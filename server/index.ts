// API de reservas.  Desarrollo:  npx tsx watch server/index.ts
// Variables: PORT (3001), ADMIN_TOKEN (para listar/cancelar reservas), DATA_DIR (server/data),
//            TRUST_PROXY (cantidad de proxies delante del servidor: 1 con Coolify, Nginx, Render, etc.)
import express, { type NextFunction, type Request, type Response } from 'express';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { RULES, getWindow, validateBooking } from './rules.js';
import { addBooking, bookedSlots, listBookings, removeBooking } from './store.js';

const app = express();
app.disable('x-powered-by');

// Detrás de un proxy, sin esto todos los visitantes parecerían tener la misma IP
const proxies = Number(process.env.TRUST_PROXY);
if (Number.isInteger(proxies) && proxies > 0) app.set('trust proxy', proxies);

app.use(express.json({ limit: '10kb' }));

// Máximo 10 intentos de reserva por hora y por IP
const HOUR = 3_600_000;
const attempts = new Map<string, number[]>();

setInterval(() => {
  const now = Date.now();
  for (const [ip, times] of attempts) {
    if (times.every((time) => now - time >= HOUR)) attempts.delete(ip); // evita que el mapa crezca sin fin
  }
}, HOUR).unref();

function rateLimit(req: Request, res: Response, next: NextFunction): void {
  const key = req.ip ?? 'desconocida';
  const now = Date.now();
  const recent = (attempts.get(key) ?? []).filter((time) => now - time < HOUR);

  if (recent.length >= 10) {
    res.status(429).json({ error: 'Demasiados intentos. Probá más tarde.' });
    return;
  }
  attempts.set(key, [...recent, now]);
  next();
}

function adminOnly(req: Request, res: Response, next: NextFunction): void {
  const token = process.env.ADMIN_TOKEN;
  if (!token || req.get('authorization') !== `Bearer ${token}`) {
    res.status(401).json({ error: 'No autorizado.' });
    return;
  }
  next();
}

app.get('/api/availability', (_req: Request, res: Response) => {
  const { from, to } = getWindow();
  res.set('Cache-Control', 'no-store');
  res.json({ weekdays: RULES.weekdays, slots: RULES.slots, from, to, booked: bookedSlots(from, to) });
});

app.post('/api/bookings', rateLimit, (req: Request, res: Response) => {
  const result = validateBooking(req.body);
  if (!result.ok) {
    res.status(400).json({ error: result.error });
    return;
  }

  const booking = addBooking(result.booking);
  if (!booking) {
    res.status(409).json({ error: 'Ese horario ya fue reservado.' });
    return;
  }
  res.status(201).json({ id: booking.id });
});

app.get('/api/admin/bookings', adminOnly, (_req: Request, res: Response) => {
  res.json(listBookings().sort((a, b) => `${a.date}${a.slot}`.localeCompare(`${b.date}${b.slot}`)));
});

app.delete('/api/admin/bookings/:id', adminOnly, (req: Request<{ id: string }>, res: Response) => {
  if (!removeBooking(req.params.id)) {
    res.status(404).json({ error: 'No existe esa reserva.' });
    return;
  }
  res.status(204).end();
});

// En producción (después de `npm run build`) este mismo servidor entrega el sitio
const dist = path.resolve('dist');
if (existsSync(dist)) {
  app.use(
    express.static(dist, {
      setHeaders: (res, filePath) => {
        // Los archivos de /assets llevan un hash en el nombre: se pueden cachear para siempre
        if (filePath.includes(`${path.sep}assets${path.sep}`)) {
          res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
        }
      },
    })
  );
  // Las rutas de la app (/conocenos, /servicios...) devuelven index.html; un archivo que no existe, 404
  app.use((req: Request, res: Response, next: NextFunction) => {
    const isPage = req.method === 'GET' && !req.path.startsWith('/api') && !path.extname(req.path);
    if (isPage) res.sendFile(path.join(dist, 'index.html'));
    else next();
  });
}

app.use((error: unknown, _req: Request, res: Response, _next: NextFunction) => {
  const status = (error as { status?: unknown } | null)?.status === 400 ? 400 : 500;
  res.status(status).json({ error: status === 400 ? 'Datos inválidos.' : 'Error del servidor.' });
});

const port = Number(process.env.PORT ?? 3001);
app.listen(port, () => console.log(`API de reservas escuchando en el puerto ${port}`));