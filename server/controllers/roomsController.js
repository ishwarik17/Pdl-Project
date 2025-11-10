import prisma from '../utils/prisma.js';

export async function listRooms(req, res) {
  try {
    const rooms = await prisma.room.findMany({ orderBy: { id: 'desc' } });
    res.json(rooms);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}

export async function getRoom(req, res) {
  try {
    const id = Number(req.params.id);
    const room = await prisma.room.findUnique({ where: { id } });
    if (!room) return res.status(404).json({ error: 'Room not found' });
    res.json(room);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}

export async function createRoom(req, res) {
  try {
    const data = req.body;
    const room = await prisma.room.create({ data: {
      name: data.name,
      type: data.type,
      price: data.price ? Number(data.price) : 0,
      status: data.status || 'available',
      occupancy: data.occupancy ? Number(data.occupancy) : 2,
      amenities: data.amenities || null,
      description: data.description || null,
      images: data.images ? JSON.parse(JSON.stringify(data.images)) : [],
    }});
    res.status(201).json(room);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
}

export async function updateRoom(req, res) {
  try {
    const id = Number(req.params.id);
    const data = req.body;
    const room = await prisma.room.update({ where: { id }, data: {
      name: data.name,
      type: data.type,
      price: data.price !== undefined ? Number(data.price) : undefined,
      status: data.status,
      occupancy: data.occupancy !== undefined ? Number(data.occupancy) : undefined,
      amenities: data.amenities,
      description: data.description,
      images: data.images ? JSON.parse(JSON.stringify(data.images)) : undefined,
    }});
    res.json(room);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
}

export async function deleteRoom(req, res) {
  try {
    const id = Number(req.params.id);
    await prisma.room.delete({ where: { id } });
    res.json({ message: 'Room deleted successfully' });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
}
