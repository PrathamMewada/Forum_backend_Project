import express, { NextFunction, Response, Request } from "express";
import bcrypt from "bcrypt";
import jwt from 'jsonwebtoken';
import { authenticateToken } from '../middleware/authentication';

const router = express.Router();

const userDb: any = []; // mock database

router.post("/create", async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userName = req.body.userName;
        const userPassword = req.body.userPassword;
    
        const salt = await bcrypt.genSalt(); 
        const hashedPassword = await bcrypt.hash(userPassword, salt);
    
        const createUser = {
            userName: userName,
            userPassword: hashedPassword
        };
    
        userDb.push(createUser);

        res.status(200).json(createUser);


    } catch (error) {
        console.log(`Error in retrieving shopping cart: ${JSON.stringify((error as Error).message)}`);
        res.status(500).json({
          message: `Error in retrieving shopping cart: ${JSON.stringify((error as Error).message)}`
        });
      }
})

router.post("/login", async (req: Request, res: Response, next: NextFunction) => {
    try {
        const user: any = userDb.find((savedUser: any) => {
            if(savedUser.userName === req.body.userName){
                return savedUser;
            }
            return null;
        });

        if(!user){
            throw new Error("Error logging in, unable to find username!!");
        }

        const compareResult = await bcrypt.compare(req.body.userPassword, user.userPassword);

        if(compareResult){
            res.status(200).json({
                message: "User logged in successfully!",
                user: user
            });
        }else{
            throw new Error("Error logging in, invalid password!");
        }

    } catch (error) {
        console.log(`Error in retrieving shopping cart: ${JSON.stringify((error as Error).message)}`);
        res.status(500).json({
          message: `Error in retrieving shopping cart: ${JSON.stringify((error as Error).message)}`
        });
      }
})

router.post("/loginJwt", async (req: Request, res: Response, next: NextFunction) => {
    try {
        const user: any = userDb.find((savedUser: any) => {
            if(savedUser.userName === req.body.userName){
                return savedUser;
            }
            return null;
        });

        if(!user){
            throw new Error("Error logging in, unable to find username!!");
        }

        const compareResult = await bcrypt.compare(req.body.userPassword, user.userPassword);

        if(!compareResult){
            throw new Error("Error logging in, invalid password!");
        }

        const accessToken = jwt.sign({
            name: user.userName,
        }, "12345abc");

        res.json({
            accessToken: accessToken,
        })

    } catch (error) {
        console.log(`Error in retrieving shopping cart: ${JSON.stringify((error as Error).message)}`);
        res.status(500).json({
            message: `Error in retrieving shopping cart: ${JSON.stringify((error as Error).message)}`
        });
    }
})

router.post("/checkUserAuthenticated", authenticateToken, async (req: any, res: any, next: any) => {
    try {
        const user = req.user;
        console.log(user);
        res.json({
            // Will also contain an IAT which is the time when the token was issued
            message: "user has access",
            user,
        })

    } catch (error) {
        console.log(`Error in retrieving shopping cart: ${JSON.stringify((error as Error).message)}`);
        res.status(500).json({
            message: `Error in retrieving shopping cart: ${JSON.stringify((error as Error).message)}`
        });
    }
})

export = router;


