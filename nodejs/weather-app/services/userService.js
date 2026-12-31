
const pool = require("../config.js/db");
const bcrypt = require("bcrypt");

exports.getUsers = async() => {
 const users = await pool.query("SELECT * FROM users");
 return users.rows;
};


exports.getUserById = async (id) =>{
 const user = await pool.query( "SELECT * FROM users WHERE id = $1",
    [id] );
      if(user.rows.length === 0){
         const error = new Error (`user not found`);
         error.statusCode = 404;
         throw error;
      }else{
         console.log(user.rows)
         return user.rows[0];
      }
   
};

exports.createEmployee = async (name, email,age) => {
   const userResult = await pool.query( "INSERT INTO users (name, email, age) VALUES ($1, $2,$3) RETURNING *",
    [name, email, age]);
      return userResult.rows[0];
};

exports.updateUser = async (name, email, age,id) => {
const updateUser = await pool.query(
    `UPDATE users
     SET name = $1,
         email = $2,
         age =$3
     WHERE id = $4
     RETURNING *`,
    [name, email, age, id])
     return updateUser.rows[0];
}

exports.patchUser = async(name, email, age, id) => {
   const patchUser = await pool.query(
    `UPDATE users
     SET name = $1,
         email = $2,
         age =$3
     WHERE id = $4
     RETURNING *`,
    [name, email, age, id])
     return patchUser.rows[0];
}

 exports.deleteUser = async(id) => {
   console.log(id)
   const deleteUser = await pool.query(
     `DELETE FROM users
     WHERE id = $1
     RETURNING *`,
    [id])
    console.log(deleteUser)
     return deleteUser.rows[0];
}


exports.createUsers = async(name, email, passwordData,role) => {

   // hashing password
  const password = await bcrypt.hash(passwordData, 10);
  const result = await pool.query(
    `INSERT INTO users (name, email, password,role)
     VALUES ($1, $2, $3,$4)
     RETURNING *`,
    [name, email, password,role]
  );
  return result.rows[0];
}

exports.loginUsers = async(email) => {
  console.log('inservice');
    const result = await pool.query(
      'SELECT * FROM users WHERE email = $1',
      [email]
    );
    console.log("result", result.rows[0])
    return result.rows[0];
}

exports.getUserById= async(id)=>{
  const userData = await pool.query(
 `SELECT * FROM users WHERE id = $1`,
      [id]
  )
  console.log(userData)
    return userData.rows[0];
}


exports.deleteUserData= async(id)=>{
  console.log('...in deleteservice')
 const deleteUser = await pool.query(
     `DELETE FROM users
     WHERE id = $1
     RETURNING *`,
    [id])
    console.log(deleteUser)
     return deleteUser.rows[0];
}

exports.getStudents= async() => {
  const students = await pool.query(`SELECT * FROM students`);
  return students.rows;
}

exports.getStudentsById = async(id) => {
  console.log('inn ...service');
  const student = await pool.query(
    "SELECT * FROM students WHERE id =$1",
    [id]
  );
  console.log(student)
  return student.rows[0]
}

exports.addStudent = async(name, email,age) => {
  const student = await pool.query(`INSERT INTO students(name,email,age)
   VALUES($1, $2, $3) RETURNING *`, [name,email,age]);
   return student.rows[0];
}

exports.createBulkstudent = async(studentData)=> { 
  const placeHolder= [];
  const values=[]
  studentData.forEach((element,i) => {
    const positions = i*3;
    placeHolder.push(`($${positions + 1}, $${positions+2}, $${positions+3})`)
    values.push(element.name, element.email, element.age);
  });
  const data = await pool.query(`INSERT INTO students(name,email,age)
    VALUES ${placeHolder.join(',')}
    RETURNING * `, values);
    console.log(data.rows)
    return data.rows;
}

exports.updateStudentData = async(name,email,age,id)=> {
  const studentData = await pool.query(`UPDATE students 
    SET name=$1, 
    email=$2, 
    age=$3
   WHERE id=$4 
   RETURNING *`,
   [name,email,age,id])
   return studentData.rows[0]
}

exports.deleteStudentData= async(id)=> {
  const student = await pool.query(`DELETE FROM students WHERE id = $1 RETURNING *`, [id]);
  return student.rows;
}

exports.getStudentCourses= async(id)=> {
  const coursesData = await pool.query(`
    SELECT  s.id AS student_id,
    s.name AS student_name,
    c.id AS course_id,
    c.name AS course_name
    FROM students s
     INNER JOIN courses c
     ON s.id = c.user_id
     WHERE s.id = $1
    `, [id]);
    return coursesData.rows
}

exports.getAllCousersWithAssociatedUsers = async() => {
 const courses = await pool.query(`SELECT 
  s.name AS s_name,
  s.id AS s_id,
  c.id AS c_id,
  c.name AS c_name
  FROM students s
  RIGHT JOIN courses c
  ON s.id = c.user_id
  `)
  return courses.rows
};

exports.getAllstudentsAssociatedWithCourses = async() => {
  console.log('...in service')
  const students = await pool.query(`SELECT 
    s.name AS S1_name,
    s.id AS S1_id ,
    c.name AS C1_name
    FROM students s
    LEFT JOIN courses c
    ON s.id = c.user_id
    `);
    console.log(students);
    return students.rows
}

exports.getFulldataOfstudentandCourses = async()=> {
  const fullData = await pool.query(`SELECT 
    s.name AS studentdata_name,
    s.id AS studentdata_id,
    c.id AS coursedata_id,
    c.name AS courseData_name
    FROM students s 
    FULL OUTER JOIN courses c
    ON s.id = c.user_id `
  );

  return fullData.rows;
}