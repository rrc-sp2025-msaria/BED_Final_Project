import express from "express";
import * as memberController from "../controllers/memberController";
import { validateRequest } from "../middleware/validate";
import { memberSchemas } from "../validation/memberSchemas";
import authenticate from "../middleware/authenticate";
import isAuthorized from "../middleware/authorize";

const memberRouter = express.Router();

/**
 * @openapi
 * /members:
 *   post:
 *     summary: Create a new member
 *     tags: [Members]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - role
 *             properties:
 *               name:
 *                 type: string
 *                 example: "John Doe"
 *               email:
 *                 type: string
 *                 example: "john@email.com"
 *               role:
 *                 type: string
 *                 example: "member"
 *     responses:
 *       '201':
 *         description: Member created
 */
memberRouter.post("/", authenticate, isAuthorized({ hasRole: ["admin"] }),
    validateRequest(memberSchemas.create), memberController.createMember
);

/**
 * @openapi
 * /members:
 *   get:
 *     summary: Get all members
 *     tags: [Members]
 *     responses:
 *       '200':
 *         description: List of members
 */
memberRouter.get("/", authenticate, isAuthorized({ hasRole: ["admin", "leader"]}),
    memberController.getMembers);

/**
 * @openapi
 * /members/{id}:
 *   get:
 *     summary: Get member by ID
 *     tags: [Members]
 */
memberRouter.get("/:id", authenticate, isAuthorized({ hasRole: ["admin", "leader"]}),
    validateRequest(memberSchemas.getById), memberController.getMember
);

/**
 * @openapi
 * /members/{id}:
 *   put:
 *     summary: Update a member
 *     tags: [Members]
 */
memberRouter.put("/:id", authenticate,
    isAuthorized({ hasRole: ["admin", "leader", "member"], allowSameUser: true }),
    validateRequest(memberSchemas.update), memberController.updateMember
);

/**
 * @openapi
 * /members/{id}:
 *   delete:
 *     summary: Delete a member
 *     tags: [Members]
 */
memberRouter.delete("/:id", authenticate, isAuthorized({ hasRole: ["admin"] }),
    validateRequest(memberSchemas.delete), memberController.deleteMember
);

export default memberRouter;