import { Router } from "express";
import {
    moderatePost,
    flagUser,
    getPostById,
    getUserProfile,
    getFlaggedContentStats,
} from "../controllers/moderationController";

const router: Router = Router();

/**
 * @openapi
 * /moderation/post/{id}:
 *   get:
 *     summary: Retrieve a post by ID
 *     tags: [Moderation]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *         description: ID of the post to retrieve
 *     responses:
 *       200:
 *         description: Post retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message: { type: string, example: "Post retrieved successfully" }
 *                 data:
 *                   $ref: "#/components/schemas/Post"
 *       404:
 *         description: Post not found
 *         content:
 *           application/json:
 *             schema: { $ref: "#/components/schemas/ErrorResponse" }
 */
router.get("/post/:id", getPostById);

/**
 * @openapi
 * /moderation/post/{id}/moderate:
 *   post:
 *     summary: Moderate a post by ID
 *     tags: [Moderation]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *         description: ID of the post to moderate
 *     responses:
 *       200:
 *         description: Post moderated
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message: { type: string, example: "Post moderated successfully" }
 *                 data:
 *                   $ref: "#/components/schemas/ModerateResult"
 *       400:
 *         description: Bad request
 *         content:
 *           application/json:
 *             schema: { $ref: "#/components/schemas/ErrorResponse" }
 *       404:
 *         description: Post not found
 *         content:
 *           application/json:
 *             schema: { $ref: "#/components/schemas/ErrorResponse" }
 */
router.post("/post/:id/moderate", moderatePost);

/**
 * @openapi
 * /moderation/user/{id}/profile:
 *   get:
 *     summary: Retrieve a user profile by ID
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *         description: ID of the user to retrieve
 *     responses:
 *       200:
 *         description: User profile retrieved
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message: { type: string, example: "User profile retrieved successfully" }
 *                 data:
 *                   $ref: "#/components/schemas/UserProfile"
 *       404:
 *         description: User not found
 *         content:
 *           application/json:
 *             schema: { $ref: "#/components/schemas/ErrorResponse" }
 */
router.get("/user/:id/profile", getUserProfile);

/**
 * @openapi
 * /moderation/user/{id}/flag:
 *   post:
 *     summary: Flag a user
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *         description: ID of the user to flag
 *     requestBody:
 *       required: false
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               reason:
 *                 type: string
 *                 description: Reason for flagging
 *                 example: Spam
 *     responses:
 *       200:
 *         description: User flagged successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message: { type: string, example: "User flagged successfully" }
 *                 data:
 *                   $ref: "#/components/schemas/FlagUserResult"
 *       400:
 *         description: Bad request
 *         content:
 *           application/json:
 *             schema: { $ref: "#/components/schemas/ErrorResponse" }
 *       404:
 *         description: User not found
 *         content:
 *           application/json:
 *             schema: { $ref: "#/components/schemas/ErrorResponse" }
 */
router.post("/user/:id/flag", flagUser);

/**
 * @openapi
 * /moderation/content/flags/stats:
 *   get:
 *     summary: Get flagged content statistics
 *     tags: [Statistics]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Statistics summary
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message: { type: string, example: "Flagged content statistics" }
 *                 data: { $ref: "#/components/schemas/FlaggedStats" }
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema: { $ref: "#/components/schemas/ErrorResponse" }
 */
router.get("/content/flags/stats", getFlaggedContentStats);

export default router;