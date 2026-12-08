import { PrismaClient } from "@prisma/client";
import { addDays, salonNow } from "../lib/time";

const prisma = new PrismaClient();

async function main() {
  // Dev seed: wipes existing data
  await prisma.booking.deleteMany();
  await prisma.service.deleteMany();

  // Every service takes exactly one 30-minute slot (decision D2)
  const defs = [
    { name: "Haircut", price: 400 },
    { name: "Beard Trim", price: 200 },
    { name: "Hair Colour", price: 1200 },
    { name: "Facial", price: 800 },
    { name: "Head Massage", price: 300 },
  ];
  const services = [];
  for (const d of defs) {
    services.push(await prisma.service.create({ data: { ...d, durationMinutes: 30 } }));
  }

  const today = salonNow().date;
  const tomorrow = addDays(today, 1);
  const dayAfter = addDays(today, 2);

  const bookings = [
    { ref: "SB-SEED01", s: 0, date: tomorrow, time: "10:00", name: "Asha Verma", phone: "9876543210", status: "CONFIRMED" as const },
    { ref: "SB-SEED02", s: 3, date: tomorrow, time: "11:30", name: "Rohit Singh", phone: "9876500011", status: "PENDING" as const },
    { ref: "SB-SEED03", s: 1, date: tomorrow, time: "15:00", name: "Meera Joshi", phone: "9811122233", status: "CANCELLED" as const },
    { ref: "SB-SEED04", s: 2, date: dayAfter, time: "14:00", name: "Kabir Rao", phone: "9822233344", status: "CONFIRMED" as const },
  ];
  for (const b of bookings) {
    await prisma.booking.create({
      data: {
        reference: b.ref,
        serviceId: services[b.s].id,
        date: b.date,
        startTime: b.time,
        customerName: b.name,
        phone: b.phone,
        status: b.status,
      },
    });
  }
  console.log(`Seeded ${services.length} services and ${bookings.length} bookings.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
