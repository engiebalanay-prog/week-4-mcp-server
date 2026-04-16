import pg from "pg";

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

export interface Person {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  bio: string;
  photo: string;
  github: string;
  linkedin: string;
  website: string;
  createdAt: Date;
  updatedAt: Date;
}

export async function listPersons(): Promise<Person[]> {
  const { rows } = await pool.query(
    'SELECT * FROM "Person" ORDER BY "createdAt" DESC'
  );
  return rows;
}

export async function getPersonById(id: string): Promise<Person | null> {
  const { rows } = await pool.query('SELECT * FROM "Person" WHERE id = $1', [
    id,
  ]);
  return rows[0] ?? null;
}

export async function createPerson(data: {
  name: string;
  email: string;
  phone?: string | undefined;
  address?: string | undefined;
  bio?: string | undefined;
  photo?: string | undefined;
  github?: string | undefined;
  linkedin?: string | undefined;
  website?: string | undefined;
}): Promise<Person> {
  const id = generateCuid();
  const now = new Date();
  const { rows } = await pool.query(
    `INSERT INTO "Person" (id, name, email, phone, address, bio, photo, github, linkedin, website, "createdAt", "updatedAt")
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12) RETURNING *`,
    [
      id,
      data.name,
      data.email,
      data.phone ?? "",
      data.address ?? "",
      data.bio ?? "",
      data.photo ?? "",
      data.github ?? "",
      data.linkedin ?? "",
      data.website ?? "",
      now,
      now,
    ]
  );
  return rows[0];
}

export async function updatePerson(
  id: string,
  data: { [K in keyof Omit<Person, "id" | "createdAt" | "updatedAt">]?: Person[K] | undefined }
): Promise<Person | null> {
  const existing = await getPersonById(id);
  if (!existing) return null;

  const merged = { ...existing, ...data, updatedAt: new Date() };
  const { rows } = await pool.query(
    `UPDATE "Person" SET name=$1, email=$2, phone=$3, address=$4, bio=$5, photo=$6, github=$7, linkedin=$8, website=$9, "updatedAt"=$10
     WHERE id=$11 RETURNING *`,
    [
      merged.name,
      merged.email,
      merged.phone,
      merged.address,
      merged.bio,
      merged.photo,
      merged.github,
      merged.linkedin,
      merged.website,
      merged.updatedAt,
      id,
    ]
  );
  return rows[0];
}

export async function deletePerson(id: string): Promise<boolean> {
  const result = await pool.query('DELETE FROM "Person" WHERE id = $1', [id]);
  return (result.rowCount ?? 0) > 0;
}

function generateCuid(): string {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substring(2, 10);
  return `c${timestamp}${random}`;
}
