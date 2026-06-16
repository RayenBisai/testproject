import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.lening.deleteMany();
  await prisma.lener.deleteMany();
  await prisma.boek.deleteMany();

  await prisma.boek.createMany({
    data: [
      { titel: "De brief voor de koning", schrijver: "Tonke Dragt", genre: "Avontuur", beschrijving: "Klassieker voor lezers die spanning en fantasy willen." },
      { titel: "Het leven van een loser", schrijver: "Jeff Kinney", genre: "Humor", beschrijving: "Toegankelijke titel voor snelle lezers." },
      { titel: "Python Crash Course", schrijver: "Eric Matthes", genre: "Programmeren", beschrijving: "Handig voor Software Developer studenten." },
      { titel: "Mindset", schrijver: "Carol Dweck", genre: "Persoonlijke ontwikkeling", beschrijving: "Over leren, oefenen en groeien." },
    ],
  });
}

main()
  .then(() => console.log("Database gevuld met voorbeeldboeken."))
  .finally(async () => prisma.$disconnect());
