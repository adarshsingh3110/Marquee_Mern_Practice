import express from "express";
import { logger } from "./middleware/logger.js";
import studentRoutes from "./routes/studentRoutes.js";
import courseRoutes from "./routes/courseRoutes.js";
import departmentRoutes from "./routes/departmentRoutes.js";
import teacherRoutes from "./routes/teacherRoutes.js";

const app = express();

app.use(express.json());
app.use(logger);

app.use("/student", studentRoutes);
app.use("/course", courseRoutes);
app.use("/department", departmentRoutes);
app.use("/teacher", teacherRoutes);


app.listen(3001, () => {
    console.log("http://localhost:3001");
});