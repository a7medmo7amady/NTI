//db.Course.aggregate([{$group: {_id: null,totalFinalMarks: { $sum: "$finalMark" }}}])

//1.

db.Course.aggregate([{$group: {_id: null,totalFinalMarks: { $sum: "$FinalMark" }}}])

//2.

db.Student.aggregate([{$group: {_id: null,count: { $sum: 1 }}}])

//3.

//db.Student.insertOne({FirstName: "Ali",LastName: "Khaled",IsFired: false,FacultyID: 1,Courses: [{ CourseID: 101, CourseName: "Math", Grade: 70 },]});

db.Student.find()

db.Student.find({ FirstName: "Ali" },{ Courses: 1, _id: 0 })


//4.
//db.Student.insertOne({FirstName: "Mohamed",LastName: "Ibrahim",IsFired: false,FacultyID: 1})

var student = db.Student.findOne({ FirstName: "Mohamed" });
db.Faculty.findOne({ FacultyID: student.FacultyID });

//db.Student.find()

//5.
db.Student.aggregate([
  {
    $lookup: {
      from: "Faculty",    
      localField: "Faculty.$id",
      foreignField: "_id",
      as: "FacultyDetails"
    }
  },
  { $match: { FirstName: "Ahmed" } }
])
//6.
db.Faculty.createIndex(
  { Name: 1 },
  { unique: true }
)


//db.Student.find()
//db.Course.find()