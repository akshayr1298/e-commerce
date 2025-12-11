import express, { NextFunction, Request, Response } from "express";
import dotenv from "dotenv";
import morgan from "morgan";
import helmet from "helmet";
import bodyParser from "body-parser";
import cors from "cors";
import rateLimit from "express-rate-limit";
import config from "./config/env";
import logger from "./lib/logger";
import pool from "./config/database/index";
import * as Routes from "./routes";
// import { ApolloServer } from "@apollo/server";
// import { startStandaloneServer } from "@apollo/server/standalone";
// import { resolvers } from "./graphql/resolver";
// import { swaggerDocs } from "./config/swagger";

dotenv.config();

const app: express.Application = express();
const origin: string = process.env.ORIGIN ?? "*";
const port = config.port as number;

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, //* 15 minutes
  max: 100, //* limit each IP
  message: {
    success: false,
    statusCode: 429,
    message: "Too many requests, please try again later.",
  },
  standardHeaders: true, //* return rate limit info in headers
  legacyHeaders: false, //* disable X-RateLimit headers
});

// app.use(morgan("dev"));

const morganFormate: string = ":method :url :status :response-time ms";
app.use(morgan(morganFormate));
app.use(
  morgan(morganFormate, {
    stream: {
      write: (message) => {
        //* Correcting the split method usage
        const parts = message.split(" ");
        const log = {
          method: parts[0], //* HTTP method
          url: parts[1], //* URL
          status: parts[2], //* HTTP status code
          responseTime: parts[parts.length - 2], //* Response time in ms
        };
        logger.info(JSON.stringify(log));
      },
    },
  })
);
app.use(helmet());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(
  cors({
    optionsSuccessStatus: 200,
    origin,
    credentials: true,
    methods: "GET,POST,PUT,PATCH,DELETE",
  })
);

/* database connect */
pool
  .connect()
  .then(() => {
    logger.info("database is connected");
  })
  .catch((error: any) => {
    logger.error("Error connecting to the database", error);
    process.exit(1);
  });

app.use(limiter);

//*application middleware config in routes
app.get("/", (req: Request, res: Response) => {
  logger.info("server is healthy");
  return res.json({
    success: true,
    statusCode: 200,
    message: "server is healthy",
  });
});

//* graphql setup
// const typeDefs = `#graphql
//   # Comments in GraphQL strings (such as this one) start with the hash (#) symbol.
//   # This "Book" type defines the queryable fields for every book in our data source.
//   type Book {
//     title: String
//     author: String
//   }
//   # The "Query" type is special: it lists all of the available queries that
//   # clients can execute, along with the return type for each. In this
//   # case, the "books" query returns an array of zero or more Books (defined above).
//   type Query {
//     books: [Book]
//   }
// `;
// const server = new ApolloServer({
//   typeDefs,
//   resolvers,
// });

// // Passing an ApolloServer instance to the `startStandaloneServer` function:
// //  1. creates an Express app
// //  2. installs your ApolloServer instance as middleware
// //  3. prepares your app to handle incoming requests
// const graphqlServer = async () => {
//   const { url } = await startStandaloneServer(server, {
//     listen: { port: 5000 },
//   });
//   console.log(`🚀  Server ready at: ${url}`);
// };
// graphqlServer();

//* REST API config
Routes.init(app);
// swaggerDocs(app, port);

//! error handling-middleware
app.use((req: Request, res: Response, next: NextFunction) => {
  const error = new Error("NOT FOUND") as any;
  error.statusCode = 404;
  next(error);
});
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  const errorStatus = err.statusCode ?? 500;
  const errorMessage = err.message ?? "Something went to wrong!";
  return res.status(errorStatus).json({
    succes: false,
    status: errorStatus,
    message: errorMessage,
    // stack: err.stack,
  });
});

if (config.NODE_ENV !== "test") {
  app.listen(port, () => {
    logger.info(`server is running on port: ${port}`);
  });
}
export default app;
