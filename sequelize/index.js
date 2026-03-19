import express from 'express';
import dotenv from 'dotenv';
import sequelize from './config/database.js';
import utilisateurRoutes from './routes/utilisateurRoutes.js';

dotenv.config();

const app = express();
app.use(express.json());

// Routes
app.use('/api/utilisateurs', utilisateurRoutes);

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log('Connexion PostgreSQL réussie !');

    await sequelize.sync({ alter: true }); 
    console.log('Tables synchronisées avec succès !');

    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  } catch (error) {
    console.error('Impossible de démarrer le serveur :', error);
  }
};

startServer();