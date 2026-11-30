import { Request, Response } from "express";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { User } from '../models/user.model.js';

async function isUserExist(email: string): Promise<boolean> {
  const user = await User.findOne({ email });

  return !!user;
}

export const register = async (req: Request, res: Response): Promise<Response> => {


  try {
    const { name, email, password } = req.body;
    if (!email || !password || !name) {
      return res.status(400).json({ message: 'Email, password and name are required' });
    }

    const userExists = await isUserExist(email);

    if (userExists) {
      return res.status(409).json({
        message: 'Email already exists'
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);


    const newUser = new User({
      name,
      email,
      password: hashedPassword
    });

    await newUser.save();

    return res.status(201).json({
      message: 'User registered successfully'
    });

  } catch (error) {
    return res.status(500).json({
      message: 'Server error'
    });
  }

};

export const login = async (req: Request, res: Response): Promise<Response> => {
  try {

    const {  email, password } = req.body;
    if (!email || !password ) {
      return res.status(400).json({ message: 'Email, password  are required' });
    }

    if (!(await isUserExist(email))) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }


    const token = jwt.sign(
      { email, password },
      process.env.JWT_SECRET as string,
      { expiresIn: '7d' }
    );

    return res.status(200).json({
      message: 'Login successful',
      token,
      user: { email, password },
    });

  } catch (error) {
    return res.status(500).json({
      message: 'Server error'
    });
  }

};
