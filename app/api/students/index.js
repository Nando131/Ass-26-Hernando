let students = [
  { id: 1, name: "Hernando", age: 15, major: "RPL" },
  { id: 2, name: "Budi", age: 16, major: "TKJ" },
];

export async function GET() {
  return Response.json(students, { status: 200 });
}

export async function POST(req) {
  const body = await req.json();
  const newStudent = { id: Date.now(), ...body };
  students.push(newStudent);
  return Response.json(newStudent, { status: 201 });
}
