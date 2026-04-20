import express from 'express';
import jwt from 'jsonwebtoken';

export const authenticateToken = (req: any, res: any, next: any) => {
  const authHeader: string | undefined = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if(token == null){
    return res.status(401).json({
      message: 'No token provided',
    })
  }

  jwt.verify(token, "12345abc", (err, user) => {
    if(err) {
      return res.sendStatus(403);
    }
    req.user = user;
    next();
  })
}