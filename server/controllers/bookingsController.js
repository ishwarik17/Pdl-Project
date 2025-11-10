import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function list(req, res, next) {
  try {
    const { sort } = req.query;
    const bookings = await prisma.booking.findMany({
      orderBy: sort
        ? sort.split(',').map((s) => {
            const [field, dir] = s.split(':');
            return { [field]: (dir || 'asc').toLowerCase() };
          })
        : undefined,
      include: { room: true, customer: true },
    });
    res.json(bookings);
  } catch (err) {
    next(err);
  }
}

export async function get(req, res, next) {
  try {
    const id = parseInt(req.params.id, 10);
    const booking = await prisma.booking.findUnique({ where: { id }, include: { room: true, customer: true } });
    if (!booking) return res.status(404).json({ error: 'Booking not found' });
    res.json(booking);
  } catch (err) {
    next(err);
  }
}

export async function create(req, res, next) {
  try {
    const data = req.body;
    const created = await prisma.booking.create({ data });
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
}

export async function update(req, res, next) {
  try {
    const id = parseInt(req.params.id, 10);
    const data = req.body;
    const updated = await prisma.booking.update({ where: { id }, data });
    res.json(updated);
  } catch (err) {
    next(err);
  }
}

export async function remove(req, res, next) {
  try {
    const id = parseInt(req.params.id, 10);
    const deleted = await prisma.booking.delete({ where: { id } });
    res.json(deleted);
  } catch (err) {
    next(err);
  }
}
