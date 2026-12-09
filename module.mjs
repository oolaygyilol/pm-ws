// @ts-check
import { appRoot } from "@prisma/composer";
import nodeWsService from "./service.mjs";

export default appRoot("node-wstestwm", ({ provision }) => {
  provision(nodeWsService, { id: "nodews" });
});
