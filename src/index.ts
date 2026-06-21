import express from "express";
import coursesData from "./courses.json";
import Joi from 'joi';

const app = express();
const PORT = process.env.PORT ?? 3001;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("<h2>Hi There </h2>")
  // res.json({ message: "API playground running, Rushil!" });
});

app.get('/api/courses', (req,res) => {
  res.json({
    "data": coursesData
  })
});

app.get('/api/courses/:id', (req,res) => {
  const foundCourse = coursesData.find(c => c.id === parseInt(req.params.id));
  if(!foundCourse) {
    res.status(404).send('The Course with ID could not found');
  }
  if(foundCourse) {
    res.send("Found it")
  }
})

// Post courses
app.post('/api/courses', (req, res) => {

  const schema = Joi.object({
    name: Joi.string().min(3).required(),
  });

  const {error, value } = schema.validate(req.body);
  if(error) {
    res.status(400).send(error.details[0].message);
  }

  const course = {
    id: coursesData.length + 1,
    name: req.body.name
  }
  coursesData.push(course);
  res.send(course);
})


app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
