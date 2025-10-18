import express from "express"
import { 
    getAllUsers, 
    createUser, 
    updateUser, 
    deleteUser,
    getUserById 
} from "../controllers/users.controller.js" 

const router = express.Router()

//(Busca usuário por ID): /users/37
router.get("/:id", getUserById) 

//(Lista todos os usuários): /users
router.get("/", getAllUsers) 
// (Cria usuário)
router.post("/", createUser)
// (Atualiza usuário)
router.put("/", updateUser)
//(Deleta usuário por ID)
router.delete("/:id", deleteUser)

export default router
