import { 
    getAllUsersDB, 
    createUserDB, 
    updateUserDB, 
    deleteUserDB,
    getUserByIdDB 
} from "../services/users.service.js" 

export async function getUserById(req, res){
    try {
        const { id } = req.params; // Captura o ID da URL (ex: /users/3)
        const user = await getUserByIdDB(id);
        
        if (!user) {
            // Retorna 404 se o usuário não existir
            return res.status(404).json({ error: "Usuário não encontrado." });
        }
        
        res.json(user); // Retorna o objeto do usuário
    } catch (error) {
        console.error("Erro ao buscar usuário por ID:", error);
        res.status(500).json({ error: "Erro interno do servidor ao buscar usuário." });
    }
}

//  GET All
export async function getAllUsers(req, res){
    try {
        const clients = await getAllUsersDB();
        res.json(clients);
    } catch (error) {
        console.error("Erro ao listar usuários:", error);
        res.status(500).json({ error: "Erro interno do servidor ao buscar usuários." });
    }
}

// CREATE  POST
export async function createUser(req, res){
    try {
        const user = req.body;
        
        if (!user.name || !user.email) {
            return res.status(400).json({ error: "Nome e email são obrigatórios." });
        }

        await createUserDB(user); 

        res.status(201).json({ 
            message: "Usuário criado com sucesso" 
        });

    } catch (error) {
        console.error("Erro ao criar usuário:", error); 
        res.status(500).json({ 
            error: "Erro ao criar usuário no servidor." 
        });
    }
}

// UPDATE  PUT 
export async function updateUser(req, res){
    try {
        const { id, name, email, age, status } = req.body; 
        
        if (!id) {
            return res.status(400).json({ error: 'ID é obrigatório para atualização.' });
        }

        const updatedUser = await updateUserDB(id, name, email, age, status);
        
        if (!updatedUser) {
            return res.status(404).json({ error: 'Usuário não encontrado ou não houve alteração.' });
        }

        res.status(200).json({ 
            message: "Usuário atualizado com sucesso",
            user: updatedUser
        });
    } catch (error) {
        console.error("Erro ao atualizar usuário:", error);
        res.status(500).json({ error: "Erro interno do servidor ao atualizar usuário." });
    }
}


export async function deleteUser(req, res){
    try {
        const { id } = req.params;

        await deleteUserDB(id);

        res.status(200).json({ 
            message: "Usuário deletado com sucesso" 
        });
    } catch (error) {
        console.error("Erro ao deletar usuário:", error);
        res.status(500).json({ error: "Erro interno do servidor ao deletar usuário." });
    }
}
