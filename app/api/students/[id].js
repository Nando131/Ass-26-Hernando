let students = [
  { id: 1, name: "Hernando", age: 15, major: "RPL" },
  { id: 2, name: "Budi", age: 16, major: "TKJ" },
];

export async function PUT(req, { params }) {
  const { id } = params;
  const data = await req.json();
  const index = students.findIndex((s) => s.id === parseInt(id));
  if (index === -1)
    return Response.json({ error: "Not found" }, { status: 404 });
  students[index] = { ...students[index], ...data };
  return Response.json(students[index]);
}

export async function DELETE(req, { params }) {
  const { id } = params;
  const index = students.findIndex((s) => s.id === parseInt(id));
  if (index === -1)
    return Response.json({ error: "Not found" }, { status: 404 });
  const deleted = students.splice(index, 1);
  return Response.json(deleted[0]);
}
