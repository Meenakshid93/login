
const userService = require('../services/userService.js');
const asyncHandler = require('../utils/asyncHandler.js');
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const { redisClient } = require('../config.js/redis.js');

const jwtsecretkey ='my-secret-key-12345';
exports.getUsersData = asyncHandler(async(request, response) => {
  const cacheKey= "user:all";
  const cacheUser = await redisClient.get(cacheKey);
  if(cacheUser){
    console.log("cacheHit");
    return response.status(200).json({
      message: `user fetched successfully`,
      source: `redis`,
      users: JSON.parse(cacheUser)
    })

  }
      else{  
        console.log('cache miss');
        const users =  await userService.getUsers();
        await redisClient.set(cacheKey, JSON.stringify(users), {
          EX:60
        })
        response.status(200).json({
            message: 'Users Fetched Successfully',
            source: 'db',
            users: users
        });
      }
});

exports.getUserbyId = asyncHandler(async (req,res,next) => {
        const id = req.params.id;
      const cacheKey ='user:`${id}`';
       const cacheUser = redisClient.get(cacheKey);
       if(cacheUser){
        console.log('cachehit');
        res.status(200).json({
          source: 'redis',
          message: 'user fetched sucessfully',
          user : JSON.parse(cacheUser)
        })
       }else{
        console.log("Cache miss");
        const user = await userService.getUserById(id);
        await redisClient.set(cacheKey,JSON.stringify(user),{
          EX: 60
        });
        res.status(200).json({
            message: 'User Fetched Successfully',
            users: user,
            source: 'db'
        });
      }
   
});


exports.createEmployess = asyncHandler(async(req, res, next) => {
    const{name, email, age} = req.body;
    const newUserData =  await userService.createEmployee(name, email, age);
     res.status(202).json({
        sucess: true ,
        user: newUserData,
        message: 'User Created'
     })
});

exports.updateUsers = asyncHandler(async(req, res , next) => {
    const{name, email, age, id} = req.body;
    const updatedUser = await userService.updateUser(name,email, age, id);
    console.log(updatedUser);
    res.status(200).json({
      sucess: true,
      updatedUser: updatedUser,
      message: 'User Updated Sucessfully'
    })
});

exports.patchUser = asyncHandler(async(req, res, next) => {
    const{name, email, age, id} = req.body;
    const patchUser = await userService.patchUser(name,email, age, id);
    console.log(patchUser);
    res.status(200).json({
      sucess: true,
      updatedUserDetails: patchUser,
      message: 'User details Sucessfully Updated'
    })
  });


exports.deleteUser = asyncHandler(async(req, res, next) => {
    const id = req.params.id;
    const deletedUser = await userService.deleteUser(id);
    console.log(deletedUser);
    res.status(200).json({
      sucess: true,
      updatedUserDetails: deletedUser,
      message: 'User deleted sucessfully'
    })
});

exports.createUsers = asyncHandler(async(req, res) => {
    const{name, email , password,role} = req.body;
  const users = await userService.createUsers(name,email,password,role);
  res.status(202).json({
    sucess: 'true',
    message: 'User Created sucessfully'
  })

});


exports.loginUsers = asyncHandler(async(req,res)=> {
  const{email, password}= req.body;
  const user = await userService.loginUsers(email);
console.log(user)
  //password validation
  if(!user){
    return res.status(401).json({
      message: 'Invalid user name or password!'
    })
  }else{
      const isPasswordValid = await bcrypt.compare(
      password,
      user.password
    );
    if(!isPasswordValid){
      return res.status(401).json({
        message: 'Password is incorrect'
      })
    }
  }
  
  //generatetoken
  const token = jwt.sign(
      {
        userId: user.id,
        email: user.email,
        role: user.role
      },
      jwtsecretkey,
      {
        expiresIn: "1h"
      }
    );
   res.status(202).json({
    sucess: 'true',
    message: 'Login sucessfully',
    token : token
  })

});

exports.getUserProfile=asyncHandler(async(req,res)=> {
    console.log(req.user);
  const id = req.user.userId;
  console.log(id);
  const cacheKeyUser= `user:${id}`
  console.log('...meenakshi', cacheKeyUser);
  const cacheUser = await redisClient.get(cacheKeyUser);
  console.log(cacheUser)
  if(cacheUser){
    console.log('cachehit....');
    res.status(200).json({
      user: JSON.parse(cacheUser),
      message: 'User Fetched Successfully',
      source: 'redis'
    })
  }else{
  const user = await userService.getUserById(id);
  console.log('cachemiss....');
  await redisClient.set(cacheKeyUser,JSON.stringify(user) ,{
  EX: 60
  });
   if (!user) {
    throw new error ("User not found", 404);
  }

  res.status(200).json({
    message: 'user fetched sucessfully',
    userInfo: user,
    source: 'db'
  })
}
});


exports.deleteUserData = asyncHandler(async(req, res) => {
  console.log('...indelete')
    const id = req.params.id;
    const deletedUser = await userService.deleteUserData(id);
    console.log(deletedUser);
    res.status(200).json({
      sucess: true,
      updatedUserDetails: deletedUser,
      message: 'User deleted sucessfully'
    })
});
 
exports.getStudentData = asyncHandler(async(req,res) => {
  const students = await userService.getStudents();
  res.status(200).json({
    message : 'user fetched successfully',
    success: true,
    students : students
  })
})

exports.getStudentById = asyncHandler(async(req,res)=> {
  const student = await userService.getStudentsById(req.params.id);
  console.log('in cont', student);
  res.status(200).json({
    success: true,
    message: 'data fetched successfully',
    student: student
  })
});

exports.createStudentData = asyncHandler(async(req,res)=> {
  const{name,email,age}= req.body
 const student = await userService.addStudent(name,email,age);
 res.status(201).json({
  message: 'Student added successfully',
  sucess: true,
  student: student
 })
});

exports.createBulkStudentData = asyncHandler(async(req,res)=>{
  const studentInfo = req.body;
 const studentData = await userService.createBulkstudent(studentInfo);
 console.log(studentData);
 res.status(201).json({
  success: true,
  message : `students added`,
  students: studentData
 })
});

exports.updateStudentData = asyncHandler(async(req,res) => {
  const {name,email,age,id}= req.body;
  const student = await userService.updateStudentData(name,email,age,id);
  res.status(200).json({
    sucess: true,
    message: `student data updated successfully`,
    studentData: student
  })
});


exports.deleteStudent = asyncHandler(async(req,res) => {
  const deletedStudent = await userService.deleteStudentData(req.params.id);
  res.status(200).json({
    success: true,
    message: `student deleted successfully`,
    deletedStudentData: deletedStudent
  })
})

exports.getStudentCourses = asyncHandler(async(req, res) => {
  const coursesData = await userService.getStudentCourses(req.params.id);
  res.status(200).json({
    success: true,
    message: `Courses Fetched Successfully`,
    courses: coursesData
  })
})

exports.allCourses = asyncHandler(async(req,res)=> {
 const courses = await userService.getAllCousersWithAssociatedUsers();
 console.log(courses);
 res.status(200).json({
  sucess: true,
  courses: courses,
  message: `courses fetched successfully`
 })
});

exports.getAllStudentAssociatedWithCourses = asyncHandler(async(req, res) => {
 const studentData = await userService.getAllstudentsAssociatedWithCourses();
 res.status(200).json({
  sucess: true,
  message: `Data fetched Sucessfully`,
  student: studentData
 });
})

exports.getFulldataofStudentandcourses = asyncHandler(async(req, res)=> {
  const data = await userService.getFulldataOfstudentandCourses();
  res.status(200).json({
    sucess: true,
    message: 'data fetched successfully',
    studentData: data
  })
})