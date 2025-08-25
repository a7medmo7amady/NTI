db.getCollection("users").find({})
db.users.insertOne({FirstName: "Ahmed",LastName: "Mohammady",Age: 20,Faculty: { Name: "Engineering", Address: "Cairo" },Grades: [{ CourseName: "Math", Grade: 85, Pass: true },{ CourseName: "Physics", Grade: 80, Pass: true }],IsFired: false});
