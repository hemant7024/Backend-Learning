import express from 'express' //import express
const app = express() // create an express instance
const port = 400 // port where website is listened
const students = [
  {id:1, name:"Hemant"},
  {id:2, name:"Ankit"},
  {id:3, name:"Rahul"},
]

app.get('/students', (req, res) => {
  res.json(students);
})
app.use(express.json());
app.post('/students', (req, res) => {
  try {
    const newStudent = req.body;
    students.push(newStudent);

    res.status(201).json({
      message: "Student added",
      student: newStudent
    })
  }
  catch(error) {
    res.status(500).json({ error: 'Server error' });
    
  }
})

app.delete("/students/:id", (req, res) => {
  try {
    const id = req.params.id;
    const deletedUser = students.findIndex(
      student => students.id === Number(id)
    );
    students.splice(index, 1);
    res.json({
  message: "Student deleted"
});
  }
  catch(error) {
    res.status(500).json({error:"server error"})
  }
})
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
