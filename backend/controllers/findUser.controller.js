import { counsellorPerson } from "../models/counsellor.model.js";
import { Student } from "../models/student.model.js";

export const findUser = async (req, res) => {
  try {
    const { _id } = req.body;
    if (!_id) {
      return res.status(400).json({
        message: "Something is missing",
        success: false,
      });
    }

    const user1 = await counsellorPerson.findOne({ _id });
    if (user1) {
      const userDetails1 = {
        _id : user1._id,
        name: user1.name,
        email: user1.email,
        gender: user1.gender,
        phoneNumber: user1.phoneNumber,
        collegeName: user1.collegeName,
        branch: user1.branch,
        examName: user1.examName,
        rank: user1.rank,
        passoutYear : user1.passoutYear,
        about: user1.about,
        registrationNumber: user1.registrationNumber,
        profileImage: user1.profileImage,
        rankCard: user1.rankCard,
        collegeIdCard: user1.collegeIdCard,
        studentList: user1.studentList,
        role: user1.role,
        verification: user1.verification
      }
      return res.status(200).json({
        message: "Found user is COUNSELLOR!",
        userDetails1,
        success: true,
      });
    }

    const user2 = await Student.findOne({ _id });
    if (user2) {
      const userDetails2 = {
        about: user2.about,
        counsellorList: user2.counsellorList,
        email: user2.email,
        gender: user2.gender,
        name: user2.name,
        phoneNumber: user2.phoneNumber,
        profileImage: user2.profileImage,
        role: user2.role,
        _id: user2._id
      }
      return res.status(200).json({
        message: "Found user is STUDENT!",
        userDetails2,
        success: true,
      });
    }

    return res.status(404).json({
      message: "Account Not Found!",
      success: false,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Internal Server Error",
      success: false,
    });
  }
};

export const findIndivisual = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await counsellorPerson.findOne({ _id: id });
    // console.log(user);
    if (user) {
      return res.status(200).json({
        message: "Found user is COUNSELLOR!",
        user,
        success: true,
      });
    }

    return res.status(404).json({
      message: "Account Not Found!",
      success: false,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Internal Server Error",
      success: false,
    });
  }
};

//For Logout
export const logout = async (req, res) => {
  try {
    // return res.status(200).cookie("token", "", { maxAge: 0 }).json({
    //   message: "Logged out Successfully.",
    //   success: true,
    // });
    return res
      .clearCookie("token", {
        httpOnly: true,
        sameSite: "strict",
        secure: process.env.NODE_ENV === "production",
      })
      .status(200)
      .json({
        message: "Logged out Successfully.",
        success: true,
      });
  } catch (error) {
    console.log(error);
  }
};
