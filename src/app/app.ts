import express from "express";
import multer from "multer";
import { NextFunction, Request, Response } from "express";
import routes from "./routes.js";

const app = express();

app.use(express.json());

app.use("/api", routes);

app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
	if (err instanceof multer.MulterError) {
		return res.status(400).json({
			success: false,
			message: `Upload error: ${err.message}`,
			data: null,
			meta: null,
		});
	}

	if (err instanceof Error) {
		return res.status(500).json({
			success: false,
			message: err.message,
			data: null,
			meta: null,
		});
	}

	return res.status(500).json({
		success: false,
		message: "Internal server error",
		data: null,
		meta: null,
	});
});

export default app;
