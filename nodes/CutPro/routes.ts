// Generated from the public contract by sdks/contract.ts: do not edit.
export interface Field {
	name: string;
	kind: 'text' | 'number' | 'boolean' | 'file' | 'json';
	list?: boolean;
	required?: boolean;
	values?: (string | number | boolean)[];
	/** Of a JSON field, as it is typed. */
	example?: string;
	description?: string;
}
export interface Route {
	id: string;
	tag: string;
	title: string;
	description: string;
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	/** Takes any other field as written. */
	open?: boolean;
	inQuery?: string[];
	/** The list in the answer that becomes one item each. */
	items?: string;
	inPath: Field[];
	fields: Field[];
}
export const ROUTES: Route[] = [
	{
		id: 'getWorkspace',
		tag: 'Workspace',
		title: 'Get the workspace',
		method: 'GET',
		path: '/workspace',
		inPath: [],
		fields: [],
		description:
			'Returns the workspace this request acts on, with its plan, balance and members. A key bound to several workspaces acts on the one in the `X-Workspace-Id` header.',
	},
	{
		id: 'listWorkspaces',
		tag: 'Workspace',
		title: 'List workspaces',
		method: 'GET',
		path: '/workspaces',
		inPath: [],
		fields: [{ name: 'search', kind: 'text', description: 'Text to find in the name.' }],
		description:
			'Lists every workspace this key can act on. Pick one per request with the `X-Workspace-Id` header.',
		items: 'workspaces',
	},
	{
		id: 'createWorkspace',
		tag: 'Workspace',
		title: 'Create a workspace',
		method: 'POST',
		path: '/workspaces',
		inPath: [],
		fields: [
			{
				name: 'name',
				kind: 'text',
				required: true,
				description: "Workspace name, usually your client's name.",
			},
		],
		description:
			'Creates a workspace this key can use right away through `X-Workspace-Id`. It starts on the free plan with no credits, since credits are not shared between workspaces: fund it with `POST /api/v1/balance/transfers`.',
	},
	{
		id: 'renameWorkspace',
		tag: 'Workspace',
		title: 'Rename a workspace',
		method: 'PATCH',
		path: '/workspaces/{id}',
		inPath: [{ name: 'id', kind: 'text', required: true }],
		fields: [
			{
				name: 'name',
				kind: 'text',
				required: true,
				description: "Workspace name, usually your client's name.",
			},
		],
		description: 'Renames a workspace this key can act on. Only its owner can rename it.',
	},
	{
		id: 'deleteWorkspace',
		tag: 'Workspace',
		title: 'Delete a workspace',
		method: 'DELETE',
		path: '/workspaces/{id}',
		inPath: [{ name: 'id', kind: 'text', required: true }],
		fields: [],
		description:
			'Deletes a workspace this key can act on. Only its owner can delete it, and never the personal one.',
	},
	{
		id: 'deleteWorkspaces',
		tag: 'Workspace',
		title: 'Delete workspaces',
		method: 'POST',
		path: '/workspaces/bulk-delete',
		inPath: [],
		fields: [
			{
				name: 'workspace_ids',
				kind: 'text',
				list: true,
				required: true,
				description: 'Workspaces to delete, up to 20. Repeated IDs count once.',
			},
		],
		description:
			"Deletes many workspaces at once, under the rules of `DELETE /workspaces/{id}`. The credits of each go back to its owner's personal workspace.",
	},
	{
		id: 'getBalance',
		tag: 'Balance',
		title: 'Get balance',
		method: 'GET',
		path: '/balance',
		inPath: [],
		fields: [],
		description:
			"Returns the workspace's credit balance. While `unlimited` is `true`, jobs run without consuming it.",
	},
	{
		id: 'getBalanceHistory',
		tag: 'Balance',
		title: 'List transactions',
		method: 'GET',
		path: '/balance/history',
		inPath: [],
		fields: [
			{ name: 'page', kind: 'number', description: 'Page number. Defaults to 1.' },
			{ name: 'limit', kind: 'number', description: 'Items per page. Defaults to 50.' },
			{
				name: 'type',
				kind: 'text',
				values: [
					'credit',
					'debit',
					'refund',
					'bonus',
					'subscription_renewal',
					'subscription_activation',
				],
			},
			{
				name: 'reference_type',
				kind: 'text',
				values: [
					'subscription',
					'refund',
					'bonus',
					'usage',
					'adjustment',
					'championship',
					'championship_prize',
					'championship_refund',
					'championship_period_prize',
					'championship_per_thousand_views',
					'championship_per_post',
					'credit_bundle',
					'workspace_transfer',
					'referral',
				],
			},
			{
				name: 'reference_id',
				kind: 'text',
				description: 'Only what this ID caused, such as a submission.',
			},
			{
				name: 'created_after',
				kind: 'text',
				description: 'Only what was created at or after this time.',
			},
			{
				name: 'created_before',
				kind: 'text',
				description: 'Only what was created before this time.',
			},
		],
		description: 'Lists every credit charge, refund and top-up of the workspace, newest first.',
		items: 'transactions',
	},
	{
		id: 'listCreditOffers',
		tag: 'Balance',
		title: 'List offers',
		method: 'GET',
		path: '/balance/offers',
		inPath: [],
		fields: [{ name: 'language', kind: 'text', values: ['pt', 'en', 'es'] }],
		description:
			'Lists the plans and credit packs this workspace can buy, each with a checkout link where the user pays. Nothing is charged by this call.',
	},
	{
		id: 'transferCredits',
		tag: 'Balance',
		title: 'Transfer credits',
		method: 'POST',
		path: '/balance/transfers',
		inPath: [],
		fields: [
			{
				name: 'to_workspace_id',
				kind: 'text',
				required: true,
				description: 'Workspace that receives the credits.',
			},
			{ name: 'credits', kind: 'number', required: true, description: 'Credits to move.' },
		],
		description:
			"Moves credits from this workspace to another workspace this key can act on, both owned by the key's user. Use it to sell credits to your own clients: buy packs in one workspace, charge your client your way, then move the credits to the client's workspace.",
	},
	{
		id: 'getAutoTopup',
		tag: 'Balance',
		title: 'Get auto top-up',
		method: 'GET',
		path: '/balance/auto-topup',
		inPath: [],
		fields: [],
		description:
			"Returns this workspace's auto top-up: when the balance drops below `threshold_credits`, the saved card is charged for `credits`. `auto_topup` is null until it is set up. Only the workspace owner can read it.",
	},
	{
		id: 'saveAutoTopup',
		tag: 'Balance',
		title: 'Set up auto top-up',
		method: 'PUT',
		path: '/balance/auto-topup',
		inPath: [],
		fields: [
			{ name: 'enabled', kind: 'boolean', required: true },
			{
				name: 'threshold_credits',
				kind: 'number',
				required: true,
				description: 'Top up when the balance drops below this.',
			},
			{
				name: 'credits',
				kind: 'number',
				required: true,
				description: 'Credits bought on each top-up.',
			},
		],
		description:
			"Saves this workspace's auto top-up. Enabling it without a saved card returns `card_required` with `card_url`, a page where the owner adds a card once; the top-up turns on when the card is saved. The same card pays `POST /api/v1/balance/purchases`. Only the workspace owner can change it.",
	},
	{
		id: 'purchaseCredits',
		tag: 'Balance',
		title: 'Buy credits',
		method: 'POST',
		path: '/balance/purchases',
		inPath: [],
		fields: [{ name: 'credits', kind: 'number', required: true, description: 'Credits to buy.' }],
		description:
			"Charges the workspace's saved card (the auto top-up card, see `PUT /api/v1/balance/auto-topup`) and adds the credits to this workspace, at the same price as the packs in `GET /api/v1/balance/offers`. Bought credits can be moved to other workspaces with `POST /api/v1/balance/transfers`.",
	},
	{
		id: 'getPurchase',
		tag: 'Balance',
		title: 'Get a purchase',
		method: 'GET',
		path: '/balance/purchases/{id}',
		inPath: [{ name: 'id', kind: 'text', required: true }],
		fields: [],
		description:
			'Returns a credit purchase of this workspace, made through the API or on cut.pro. The ID is also the `reference_id` of its `credit_bundle` entry in `GET /api/v1/balance/history`. A refund takes the credits back and shows here as `refunded` or `partially_refunded`.',
	},
	{
		id: 'createVideoUpload',
		tag: 'Videos',
		title: 'Start an upload',
		method: 'POST',
		path: '/videos/upload',
		inPath: [],
		fields: [
			{
				name: 'file_name',
				kind: 'text',
				required: true,
				description: 'Original file name, used for the extension and as a fallback title.',
			},
			{ name: 'file_size', kind: 'number', required: true, description: 'File size in bytes.' },
			{
				name: 'content_type',
				kind: 'text',
				description:
					'MIME type of the file, `video/mp4` by default. The PUT must send the same `Content-Type`.',
			},
			{
				name: 'destination',
				kind: 'text',
				values: ['clipper', 'editor'],
				description:
					'What the upload is for: `clipper` (default) for a video to clip, `editor` for a finished video to post as is. Send the same value in every call of one upload.',
			},
		],
		description:
			"Returns a `video_id` and the URLs to upload a local file to, then call `POST /videos/upload/complete`. Accepts `.mp4`, `.mov`, `.m4v`, `.webm`, `.mkv`, `.mxf`, `.avi`, `.ts`, `.mts`, `.m2ts` up to your plan's size limit.",
	},
	{
		id: 'completeVideoMultipartUpload',
		tag: 'Videos',
		title: 'Complete a multipart upload',
		method: 'POST',
		path: '/videos/upload/multipart/complete',
		inPath: [],
		fields: [
			{
				name: 'video_id',
				kind: 'text',
				required: true,
				description: 'The `video_id` from `POST /videos/upload`.',
			},
			{
				name: 'upload_id',
				kind: 'text',
				required: true,
				description: 'The `upload_id` from `POST /videos/upload`.',
			},
			{
				name: 'destination',
				kind: 'text',
				values: ['clipper', 'editor'],
				description:
					'What the upload is for: `clipper` (default) for a video to clip, `editor` for a finished video to post as is. Send the same value in every call of one upload.',
			},
			{
				name: 'parts',
				kind: 'json',
				required: true,
				example: '[{"part_number":1,"etag":"\\"9b2cf535f27731c974343645a3985328\\""}]',
				description: 'Every uploaded part, ordered by `part_number`.',
			},
		],
		description:
			'Joins the uploaded parts into one file. Call it only after a `multipart` upload, then call `POST /videos/upload/complete`.',
	},
	{
		id: 'abortVideoMultipartUpload',
		tag: 'Videos',
		title: 'Abort a multipart upload',
		method: 'POST',
		path: '/videos/upload/multipart/abort',
		inPath: [],
		fields: [
			{
				name: 'video_id',
				kind: 'text',
				required: true,
				description: 'The `video_id` from `POST /videos/upload`.',
			},
			{
				name: 'upload_id',
				kind: 'text',
				required: true,
				description: 'The `upload_id` from `POST /videos/upload`.',
			},
			{
				name: 'destination',
				kind: 'text',
				values: ['clipper', 'editor'],
				description:
					'What the upload is for: `clipper` (default) for a video to clip, `editor` for a finished video to post as is. Send the same value in every call of one upload.',
			},
		],
		description:
			'Discards the parts already uploaded. Call it when you give up on an upload, or the parts keep using your storage.',
	},
	{
		id: 'completeVideoUpload',
		tag: 'Videos',
		title: 'Complete an upload',
		method: 'POST',
		path: '/videos/upload/complete',
		inPath: [],
		fields: [
			{
				name: 'video_id',
				kind: 'text',
				required: true,
				description: 'The `video_id` returned by `POST /videos/upload`.',
			},
			{
				name: 'file_name',
				kind: 'text',
				required: true,
				description: 'Original file name, used as the video title.',
			},
			{ name: 'duration', kind: 'number', required: true, description: 'Duration in seconds.' },
			{ name: 'width', kind: 'number', required: true, description: 'Width in pixels.' },
			{ name: 'height', kind: 'number', required: true, description: 'Height in pixels.' },
			{
				name: 'destination',
				kind: 'text',
				values: ['clipper', 'editor'],
				description:
					'What the upload is for: `clipper` (default) for a video to clip, `editor` for a finished video to post as is. Send the same value in every call of one upload.',
			},
		],
		description:
			'Registers an uploaded file and returns the video with its clipping price, like `POST /videos/info`. Call it after the PUT returns `200`.',
	},
	{
		id: 'listVideos',
		tag: 'Videos',
		title: 'List videos',
		method: 'GET',
		path: '/videos',
		inPath: [],
		fields: [
			{ name: 'page', kind: 'number', description: 'Page number. Defaults to 1.' },
			{ name: 'limit', kind: 'number', description: 'Items per page. Defaults to 12.' },
			{ name: 'sort', kind: 'text', values: ['recent', 'oldest', 'title', 'title-desc'] },
			{
				name: 'search',
				kind: 'text',
				description: 'Text to find in the title, description or author.',
			},
			{
				name: 'status',
				kind: 'text',
				values: ['active', 'expired'],
				description:
					'`active` has a submission whose clips are still available, `expired` has none.',
			},
			{
				name: 'platform',
				kind: 'text',
				description:
					'Only videos of this platform, such as `youtube`, or `upload` for uploaded files.',
			},
		],
		description: 'Lists the videos in the workspace, with their clip counts and latest submission.',
		items: 'videos',
	},
	{
		id: 'analyzeVideo',
		tag: 'Submissions',
		title: 'Analyze a video',
		method: 'POST',
		path: '/videos/info',
		inPath: [],
		fields: [
			{
				name: 'url',
				kind: 'text',
				required: true,
				description: 'Public video URL, such as a YouTube, Twitch, Kick or TikTok link.',
			},
		],
		description:
			'Registers a public video link and returns its details and clipping price, for free. Limited to 10 calls per minute.',
	},
	{
		id: 'deleteVideos',
		tag: 'Videos',
		title: 'Delete videos',
		method: 'POST',
		path: '/videos/bulk-delete',
		inPath: [],
		fields: [
			{
				name: 'video_ids',
				kind: 'text',
				list: true,
				required: true,
				description: 'Videos to delete, up to 100. Repeated IDs count once.',
			},
		],
		description:
			'Deletes many videos with their submissions and clips at once, and the files of `destination: editor` uploads. Running submissions are cancelled and refunded, and one with a scheduled post comes back in `failed`.',
	},
	{
		id: 'deleteVideo',
		tag: 'Videos',
		title: 'Delete a video',
		method: 'DELETE',
		path: '/videos/{videoId}',
		inPath: [
			{
				name: 'videoId',
				kind: 'text',
				required: true,
				description: 'Video ID, from `POST /videos/info` or `GET /videos`.',
			},
		],
		fields: [],
		description:
			'Deletes a video with its submissions and clips. Running submissions are cancelled and refunded. Answers `409 EDIT_HAS_SCHEDULED_POSTS` while a clip has a scheduled post.',
	},
	{
		id: 'getVideo',
		tag: 'Videos',
		title: 'Get a video',
		method: 'GET',
		path: '/videos/{videoId}',
		inPath: [
			{
				name: 'videoId',
				kind: 'text',
				required: true,
				description: 'Video ID, from `POST /videos/info` or `GET /videos`.',
			},
		],
		fields: [],
		description: 'Returns a video of the workspace.',
	},
	{
		id: 'downloadVideoSubtitles',
		tag: 'Videos',
		title: 'Download a video transcript',
		method: 'GET',
		path: '/videos/{videoId}/subtitles',
		inPath: [
			{
				name: 'videoId',
				kind: 'text',
				required: true,
				description: 'Video ID, from `POST /videos/info` or `GET /videos`.',
			},
		],
		fields: [{ name: 'format', kind: 'text', values: ['srt', 'txt'] }],
		description:
			'Returns the full transcript of the video as SRT or plain text, timed against the whole video. It exists once a submission of the video was transcribed.',
	},
	{
		id: 'requestVideoQuality',
		tag: 'Videos',
		title: 'Request higher quality',
		method: 'POST',
		path: '/videos/{videoId}/quality',
		inPath: [
			{
				name: 'videoId',
				kind: 'text',
				required: true,
				description: 'Video ID, from `POST /videos/info` or `GET /videos`.',
			},
		],
		fields: [],
		description:
			'Fetches the source again above 1080p, for plans that render in 4K. Poll `GET /videos/{videoId}/quality` until `ready`.',
	},
	{
		id: 'getVideoQuality',
		tag: 'Videos',
		title: 'Get quality status',
		method: 'GET',
		path: '/videos/{videoId}/quality',
		inPath: [
			{
				name: 'videoId',
				kind: 'text',
				required: true,
				description: 'Video ID, from `POST /videos/info` or `GET /videos`.',
			},
		],
		fields: [],
		description:
			'Returns where the fetch above 1080p stands. All flags are `false` when it was never asked, or the source has nothing above 1080p.',
	},
	{
		id: 'createSubmission',
		tag: 'Submissions',
		title: 'Create a submission',
		method: 'POST',
		path: '/videos/{videoId}/submissions',
		inPath: [
			{
				name: 'videoId',
				kind: 'text',
				required: true,
				description: 'Video ID, from `POST /videos/info` or `GET /videos`.',
			},
		],
		fields: [
			{ name: 'source_language', kind: 'text', values: ['auto', 'en', 'pt'] },
			{
				name: 'strategy_id',
				kind: 'text',
				description:
					'Strategy to clip with, from `GET /strategies`. Defaults to the standard settings.',
			},
			{
				name: 'timeframe',
				kind: 'json',
				example: '{"start":0,"end":1800}',
				description: 'Part of the video to clip. Defaults to all of it.',
			},
			{
				name: 'template_id',
				kind: 'text',
				description:
					'Template from `GET /templates` to apply to every clip. An unknown one answers `404 TEMPLATE_NOT_FOUND` before any charge.',
			},
			{
				name: 'translate_to',
				kind: 'text',
				description:
					'Language code (ISO 639-1) to translate the captions into, at an extra cost refunded if the video is already in that language. Defaults to the strategy\'s setting, and `""` turns translation off.',
			},
		],
		description:
			'Starts clipping a video and charges its credits right away. Poll the returned submission until `status` is `completed`, then list its clips.',
	},
	{
		id: 'listSubmissions',
		tag: 'Submissions',
		title: 'List submissions',
		method: 'GET',
		path: '/videos/{videoId}/submissions',
		inPath: [{ name: 'videoId', kind: 'text', required: true }],
		fields: [
			{ name: 'page', kind: 'number', description: 'Page number. Defaults to 1.' },
			{ name: 'limit', kind: 'number', description: 'Items per page. Defaults to 20.' },
			{
				name: 'status',
				kind: 'text',
				values: [
					'queued',
					'downloading',
					'transcribing',
					'video_analysis',
					'analyzing',
					'finalizing',
					'completed',
					'failed',
				],
				description: 'Only submissions in this state.',
			},
			{
				name: 'strategy_id',
				kind: 'text',
				description: 'Only submissions that used this strategy.',
			},
			{
				name: 'created_after',
				kind: 'text',
				description: 'Only what was created at or after this time.',
			},
			{
				name: 'created_before',
				kind: 'text',
				description: 'Only what was created before this time.',
			},
		],
		description: 'Lists the clipping runs of a video, newest first.',
		items: 'submissions',
	},
	{
		id: 'getSubmission',
		tag: 'Submissions',
		title: 'Get a submission',
		method: 'GET',
		path: '/videos/{videoId}/submissions/{submissionId}',
		inPath: [
			{ name: 'videoId', kind: 'text', required: true },
			{ name: 'submissionId', kind: 'text', required: true },
		],
		fields: [],
		description:
			'Returns the status of a submission. Poll it every 5 to 10 seconds until `status` is `completed` or `failed`.',
	},
	{
		id: 'deleteSubmission',
		tag: 'Submissions',
		title: 'Delete a submission',
		method: 'DELETE',
		path: '/videos/{videoId}/submissions/{submissionId}',
		inPath: [
			{ name: 'videoId', kind: 'text', required: true },
			{ name: 'submissionId', kind: 'text', required: true },
		],
		fields: [],
		description:
			'Deletes a submission and its clips. A submission still running is cancelled and refunded. Answers `409 EDIT_HAS_SCHEDULED_POSTS` while a clip has a scheduled post.',
	},
	{
		id: 'deleteSubmissions',
		tag: 'Submissions',
		title: 'Delete submissions',
		method: 'POST',
		path: '/videos/{videoId}/submissions/bulk-delete',
		inPath: [{ name: 'videoId', kind: 'text', required: true }],
		fields: [
			{
				name: 'submission_ids',
				kind: 'text',
				list: true,
				required: true,
				description: 'Submissions to delete, up to 100. Repeated IDs count once.',
			},
		],
		description:
			'Deletes many submissions of a video and their clips at once. Running ones are cancelled and refunded, and one with a scheduled post comes back in `failed`.',
	},
	{
		id: 'retrySubmission',
		tag: 'Submissions',
		title: 'Retry a submission',
		method: 'POST',
		path: '/videos/{videoId}/submissions/{submissionId}/retry',
		inPath: [
			{ name: 'videoId', kind: 'text', required: true },
			{ name: 'submissionId', kind: 'text', required: true },
		],
		fields: [],
		description:
			'Runs a `failed` submission again with the same settings and returns the new submission, charged like a new one. The failed one stays in the history.',
	},
	{
		id: 'applyTemplate',
		tag: 'Clips',
		title: 'Apply a template to clips',
		method: 'POST',
		path: '/videos/{videoId}/submissions/{submissionId}/apply_template',
		inPath: [
			{ name: 'videoId', kind: 'text', required: true },
			{ name: 'submissionId', kind: 'text', required: true },
		],
		fields: [
			{
				name: 'template_id',
				kind: 'text',
				required: true,
				description: 'Template to apply, from `GET /templates`.',
			},
			{
				name: 'clip_ids',
				kind: 'text',
				list: true,
				description: 'Clips to apply it to. Defaults to every clip of the submission.',
			},
		],
		description:
			'Starts applying a template to all or some clips of a submission, and returns how many clips it covers. Each clip then has its own edit, ready to render. One batch runs at a time per account, so another answers `429`.',
	},
	{
		id: 'getTemplateJob',
		tag: 'Clips',
		title: 'Get clip template progress',
		method: 'GET',
		path: '/videos/{videoId}/submissions/{submissionId}/apply_template',
		inPath: [
			{
				name: 'videoId',
				kind: 'text',
				required: true,
				description: 'Video ID, from `POST /videos/info` or `GET /videos`.',
			},
			{ name: 'submissionId', kind: 'text', required: true, description: 'Submission ID.' },
		],
		fields: [],
		description:
			'Returns the progress of the latest `apply_template` batch on this submission. It answers `404 NO_ACTIVE_JOB` once the batch is 10 minutes past its last update, and the clips keep their templates.',
	},
	{
		id: 'listClips',
		tag: 'Clips',
		title: 'List clips',
		method: 'GET',
		path: '/videos/{videoId}/submissions/{submissionId}/clips',
		inPath: [
			{ name: 'videoId', kind: 'text', required: true },
			{ name: 'submissionId', kind: 'text', required: true },
		],
		fields: [
			{ name: 'page', kind: 'number', description: 'Page number. Defaults to 1.' },
			{ name: 'limit', kind: 'number', description: 'Items per page. Defaults to 20.' },
			{ name: 'sort', kind: 'text', values: ['rating', 'duration', 'title', 'start_time'] },
			{ name: 'order', kind: 'text', values: ['asc', 'desc'] },
			{ name: 'min_rating', kind: 'number', description: 'Lowest `rating` to include.' },
			{ name: 'max_rating', kind: 'number', description: 'Highest `rating` to include.' },
			{
				name: 'post',
				kind: 'text',
				values: ['unposted', 'scheduled', 'posted'],
				description:
					'Only clips already `posted`, `scheduled` to post, or in no post (`unposted`).',
			},
			{ name: 'search', kind: 'text', description: 'Text to find in the title.' },
		],
		description:
			'Lists the clips of a completed submission, best rated first. Answers `410` once the submission expired: submit the video again for new clips.',
		items: 'clips',
	},
	{
		id: 'getClip',
		tag: 'Clips',
		title: 'Get a clip',
		method: 'GET',
		path: '/videos/{videoId}/submissions/{submissionId}/clips/{clipId}',
		inPath: [
			{
				name: 'videoId',
				kind: 'text',
				required: true,
				description: 'Video ID, from `POST /videos/info` or `GET /videos`.',
			},
			{ name: 'submissionId', kind: 'text', required: true, description: 'Submission ID.' },
			{ name: 'clipId', kind: 'text', required: true, description: 'Clip ID.' },
		],
		fields: [],
		description:
			'Returns one clip of a completed submission. Answers `410` once the submission expired: submit the video again for new clips.',
	},
	{
		id: 'deleteClip',
		tag: 'Clips',
		title: 'Delete a clip',
		method: 'DELETE',
		path: '/videos/{videoId}/submissions/{submissionId}/clips/{clipId}',
		inPath: [
			{
				name: 'videoId',
				kind: 'text',
				required: true,
				description: 'Video ID, from `POST /videos/info` or `GET /videos`.',
			},
			{ name: 'submissionId', kind: 'text', required: true, description: 'Submission ID.' },
			{ name: 'clipId', kind: 'text', required: true, description: 'Clip ID.' },
		],
		fields: [],
		description:
			'Deletes a clip. Answers `409 EDIT_HAS_SCHEDULED_POSTS` while it has a scheduled post.',
	},
	{
		id: 'deleteClips',
		tag: 'Clips',
		title: 'Delete clips',
		method: 'POST',
		path: '/videos/{videoId}/submissions/{submissionId}/clips/bulk-delete',
		inPath: [
			{ name: 'videoId', kind: 'text', required: true },
			{ name: 'submissionId', kind: 'text', required: true },
		],
		fields: [
			{
				name: 'clip_ids',
				kind: 'text',
				list: true,
				required: true,
				description: 'Clips to delete, up to 1000. Repeated IDs count once.',
			},
		],
		description:
			'Deletes many clips of a submission at once, such as from `GET .../clips/ids`. One with a scheduled post comes back in `failed`.',
	},
	{
		id: 'downloadClipSubtitles',
		tag: 'Clips',
		title: 'Download captions',
		method: 'GET',
		path: '/videos/{videoId}/submissions/{submissionId}/clips/{clipId}/subtitles',
		inPath: [
			{
				name: 'videoId',
				kind: 'text',
				required: true,
				description: 'Video ID, from `POST /videos/info` or `GET /videos`.',
			},
			{ name: 'submissionId', kind: 'text', required: true, description: 'Submission ID.' },
			{ name: 'clipId', kind: 'text', required: true, description: 'Clip ID.' },
		],
		fields: [{ name: 'format', kind: 'text', values: ['srt', 'txt'] }],
		description:
			"Returns the clip's captions as SRT or plain text, timed from `00:00` to match the rendered MP4. A clip with an edit uses the edit's captions, fixes and translation included.",
	},
	{
		id: 'listClipIds',
		tag: 'Clips',
		title: 'List clip IDs',
		method: 'GET',
		path: '/videos/{videoId}/submissions/{submissionId}/clips/ids',
		inPath: [
			{
				name: 'videoId',
				kind: 'text',
				required: true,
				description: 'Video ID, from `POST /videos/info` or `GET /videos`.',
			},
			{ name: 'submissionId', kind: 'text', required: true, description: 'Submission ID.' },
		],
		fields: [
			{ name: 'sort', kind: 'text', values: ['rating', 'duration', 'title', 'start_time'] },
			{ name: 'order', kind: 'text', values: ['asc', 'desc'] },
			{ name: 'min_rating', kind: 'number', description: 'Lowest `rating` to include.' },
			{ name: 'max_rating', kind: 'number', description: 'Highest `rating` to include.' },
			{
				name: 'post',
				kind: 'text',
				values: ['unposted', 'scheduled', 'posted'],
				description:
					'Only clips already `posted`, `scheduled` to post, or in no post (`unposted`).',
			},
			{ name: 'search', kind: 'text', description: 'Text to find in the title.' },
		],
		description:
			'Returns the IDs of every clip that matches the filters, unpaginated and in list order. Use it to pick clips for `apply_template`.',
	},
	{
		id: 'duplicateClip',
		tag: 'Clips',
		title: 'Duplicate a clip',
		method: 'POST',
		path: '/videos/{videoId}/submissions/{submissionId}/clips/{clipId}/duplicate',
		inPath: [
			{
				name: 'videoId',
				kind: 'text',
				required: true,
				description: 'Video ID, from `POST /videos/info` or `GET /videos`.',
			},
			{ name: 'submissionId', kind: 'text', required: true, description: 'Submission ID.' },
			{ name: 'clipId', kind: 'text', required: true, description: 'Clip ID.' },
		],
		fields: [],
		description:
			'Copies a clip and its edit into the same submission, so you can make a second version without touching the first.',
	},
	{
		id: 'rateClip',
		tag: 'Clips',
		title: 'Rate a clip',
		method: 'POST',
		path: '/videos/{videoId}/submissions/{submissionId}/clips/{clipId}/feedback',
		inPath: [
			{
				name: 'videoId',
				kind: 'text',
				required: true,
				description: 'Video ID, from `POST /videos/info` or `GET /videos`.',
			},
			{ name: 'submissionId', kind: 'text', required: true, description: 'Submission ID.' },
			{ name: 'clipId', kind: 'text', required: true, description: 'Clip ID.' },
		],
		fields: [
			{ name: 'feedback', kind: 'text', required: true, values: ['up', 'down'] },
			{
				name: 'reason',
				kind: 'text',
				values: ['bad_cut', 'bad_duration', 'wrong_framing', 'caption_errors', 'other'],
			},
		],
		description:
			'Votes a clip up or down, which teaches the AI what to pick for you. A `down` on a clip rated 5 or lower refunds up to 20% of the submission, within a monthly cap.',
	},
	{
		id: 'suggestClipTitles',
		tag: 'Clips',
		title: 'Suggest titles',
		method: 'POST',
		path: '/videos/{videoId}/submissions/{submissionId}/clips/{clipId}/title/suggest',
		inPath: [
			{
				name: 'videoId',
				kind: 'text',
				required: true,
				description: 'Video ID, from `POST /videos/info` or `GET /videos`.',
			},
			{ name: 'submissionId', kind: 'text', required: true, description: 'Submission ID.' },
			{ name: 'clipId', kind: 'text', required: true, description: 'Clip ID.' },
		],
		fields: [],
		description:
			'Writes up to three hook titles from what is said in the clip, for free. Nothing changes until you save one with `PUT .../title`. Limited to 60 calls per hour per workspace.',
	},
	{
		id: 'renameClip',
		tag: 'Clips',
		title: 'Rename a clip',
		method: 'PUT',
		path: '/videos/{videoId}/submissions/{submissionId}/clips/{clipId}/title',
		inPath: [
			{
				name: 'videoId',
				kind: 'text',
				required: true,
				description: 'Video ID, from `POST /videos/info` or `GET /videos`.',
			},
			{ name: 'submissionId', kind: 'text', required: true, description: 'Submission ID.' },
			{ name: 'clipId', kind: 'text', required: true, description: 'Clip ID.' },
		],
		fields: [
			{
				name: 'title',
				kind: 'text',
				required: true,
				description: 'Hook title shown on top of the clip.',
			},
			{
				name: 'highlights',
				kind: 'text',
				list: true,
				required: true,
				description: 'Pieces of the title the template highlights.',
			},
		],
		description:
			"Saves the clip's title and highlighted phrases, also in its edit. Render again to get the new title in the file.",
	},
	{
		id: 'getNextPart',
		tag: 'Clips',
		title: 'Check the next part',
		method: 'GET',
		path: '/videos/{videoId}/submissions/{submissionId}/clips/{clipId}/next-part',
		inPath: [
			{
				name: 'videoId',
				kind: 'text',
				required: true,
				description: 'Video ID, from `POST /videos/info` or `GET /videos`.',
			},
			{ name: 'submissionId', kind: 'text', required: true, description: 'Submission ID.' },
			{ name: 'clipId', kind: 'text', required: true, description: 'Clip ID.' },
		],
		fields: [],
		description:
			'Says whether a next part, starting where the clip ends, can be made from the same source.',
	},
	{
		id: 'createNextPart',
		tag: 'Clips',
		title: 'Create the next part',
		method: 'POST',
		path: '/videos/{videoId}/submissions/{submissionId}/clips/{clipId}/next-part',
		inPath: [
			{
				name: 'videoId',
				kind: 'text',
				required: true,
				description: 'Video ID, from `POST /videos/info` or `GET /videos`.',
			},
			{ name: 'submissionId', kind: 'text', required: true, description: 'Submission ID.' },
			{ name: 'clipId', kind: 'text', required: true, description: 'Clip ID.' },
		],
		fields: [],
		description:
			'Makes a free clip that starts where this one ends, with about the same length and the same edit plus a removable PART N text. Returns the existing one when it was already made.',
	},
	{
		id: 'renderClip',
		tag: 'Clips',
		title: 'Render a clip',
		method: 'POST',
		path: '/videos/{videoId}/submissions/{submissionId}/clips/{clipId}/render',
		inPath: [
			{
				name: 'videoId',
				kind: 'text',
				required: true,
				description: 'Video ID, from `POST /videos/info` or `GET /videos`.',
			},
			{ name: 'submissionId', kind: 'text', required: true, description: 'Submission ID.' },
			{ name: 'clipId', kind: 'text', required: true, description: 'Clip ID.' },
		],
		fields: [],
		description:
			'Starts rendering a clip to MP4, with its template when it has one. Poll the returned `id` with `GET /renders/{renderId}`.',
	},
	{
		id: 'listMonitors',
		tag: 'Monitoring',
		title: 'List monitors',
		method: 'GET',
		path: '/monitors',
		inPath: [],
		fields: [
			{ name: 'page', kind: 'number', description: 'Page number. Defaults to 1.' },
			{ name: 'limit', kind: 'number', description: 'Items per page. Defaults to 50.' },
			{ name: 'type', kind: 'text', values: ['live', 'video'] },
			{ name: 'platform', kind: 'text', values: ['youtube', 'twitch', 'kick', 'rumble', 'tiktok'] },
			{
				name: 'active',
				kind: 'boolean',
				description: 'Only monitors that are on (`true`) or stopped (`false`).',
			},
			{ name: 'search', kind: 'text', description: 'Text to find in the channel name.' },
		],
		description:
			'Lists the channels this workspace monitors, newest first. A `live` monitor also says whether the channel is on air and what its next batch costs.',
	},
	{
		id: 'createMonitor',
		tag: 'Monitoring',
		title: 'Create a monitor',
		method: 'POST',
		path: '/monitors',
		inPath: [],
		fields: [
			{
				name: 'channel',
				kind: 'text',
				description: 'Channel URL, such as `https://www.twitch.tv/login`.',
			},
			{
				name: 'creator_id',
				kind: 'text',
				description:
					'Channel from `GET /monitors/search` or `GET /monitors/discover`, instead of `channel`.',
			},
			{ name: 'type', kind: 'text', required: true, values: ['live', 'video'] },
			{
				name: 'enabled',
				kind: 'boolean',
				description: 'Whether to start monitoring right away. Defaults to `true`.',
			},
			{
				name: 'strategy_id',
				kind: 'text',
				description: 'Strategy to clip with. Defaults to the standard settings.',
			},
			{
				name: 'template_id',
				kind: 'text',
				description: 'Template from `GET /templates` to apply to every clip, or `null` for none.',
			},
			{ name: 'video_min_duration', kind: 'number' },
			{ name: 'video_max_duration', kind: 'number' },
			{ name: 'days_of_week', kind: 'number', list: true },
			{ name: 'hours_of_day', kind: 'json', example: '[[18,23]]' },
		],
		description:
			'Starts clipping a YouTube, Twitch or Kick channel, given by `channel` or `creator_id`. A `live` monitor is charged per 10-minute batch of a broadcast.',
	},
	{
		id: 'searchChannels',
		tag: 'Monitoring',
		title: 'Search channels',
		method: 'GET',
		path: '/monitors/search',
		inPath: [],
		fields: [
			{
				name: 'platform',
				kind: 'text',
				required: true,
				values: ['youtube', 'twitch', 'kick', 'rumble', 'tiktok'],
			},
			{ name: 'q', kind: 'text', required: true, description: 'Channel name or handle.' },
		],
		description:
			"Finds up to 20 YouTube, Twitch or Kick channels by name. Pass a result's `creator_id` to `POST /monitors`. Limited to 30 calls per minute.",
		items: 'channels',
	},
	{
		id: 'discoverLives',
		tag: 'Monitoring',
		title: 'Discover live channels',
		method: 'GET',
		path: '/monitors/discover',
		inPath: [],
		fields: [],
		description:
			'Returns up to 6 channels live right now, most watched first, with the price of a 10-minute batch of each. It favors Portuguese-speaking channels on Twitch and Kick, so use `GET /monitors/search` for any other.',
		items: 'channels',
	},
	{
		id: 'getMonitor',
		tag: 'Monitoring',
		title: 'Get a monitor',
		method: 'GET',
		path: '/monitors/{id}',
		inPath: [{ name: 'id', kind: 'text', required: true, description: 'Monitor ID.' }],
		fields: [],
		description: 'Returns a monitor and whether it is on.',
	},
	{
		id: 'updateMonitor',
		tag: 'Monitoring',
		title: 'Update a monitor',
		method: 'PATCH',
		path: '/monitors/{id}',
		inPath: [{ name: 'id', kind: 'text', required: true, description: 'Monitor ID.' }],
		fields: [
			{ name: 'enabled', kind: 'boolean' },
			{
				name: 'strategy_id',
				kind: 'text',
				description: 'Strategy to clip with. Defaults to the standard settings.',
			},
			{
				name: 'template_id',
				kind: 'text',
				description: 'Template from `GET /templates` to apply to every clip, or `null` for none.',
			},
			{ name: 'video_min_duration', kind: 'number' },
			{ name: 'video_max_duration', kind: 'number' },
			{ name: 'days_of_week', kind: 'number', list: true },
			{ name: 'hours_of_day', kind: 'json', example: '[[18,23]]' },
		],
		description:
			'Changes only the fields sent, and `null` clears `template_id` and the duration limits. `enabled` follows the rules of `start` and `stop`.',
	},
	{
		id: 'deleteMonitor',
		tag: 'Monitoring',
		title: 'Delete a monitor',
		method: 'DELETE',
		path: '/monitors/{id}',
		inPath: [{ name: 'id', kind: 'text', required: true, description: 'Monitor ID.' }],
		fields: [],
		description:
			'Turns the monitor off and removes it, keeping the clips it made. Creating it again for the same channel and `type` brings it back with the same `id` and history.',
	},
	{
		id: 'deleteMonitors',
		tag: 'Monitoring',
		title: 'Delete monitors',
		method: 'POST',
		path: '/monitors/bulk-delete',
		inPath: [],
		fields: [
			{
				name: 'monitor_ids',
				kind: 'text',
				list: true,
				required: true,
				description: 'Monitors to delete, up to 100. Repeated IDs count once.',
			},
		],
		description: 'Stops and deletes many monitors at once. Their clips stay.',
	},
	{
		id: 'startMonitor',
		tag: 'Monitoring',
		title: 'Start monitoring',
		method: 'POST',
		path: '/monitors/{id}/start',
		inPath: [{ name: 'id', kind: 'text', required: true, description: 'Monitor ID.' }],
		fields: [],
		description:
			'Turns the monitor on. A channel already live is recorded within about a minute, and only what airs from then on is clipped.',
	},
	{
		id: 'stopMonitor',
		tag: 'Monitoring',
		title: 'Stop monitoring',
		method: 'POST',
		path: '/monitors/{id}/stop',
		inPath: [{ name: 'id', kind: 'text', required: true, description: 'Monitor ID.' }],
		fields: [],
		description:
			'Turns the monitor off, so no new batch is clipped or charged. A monitor must stay on for 10 minutes before it can be stopped, or it answers `409 MINIMUM_MONITORING_TIME`.',
	},
	{
		id: 'listBroadcasts',
		tag: 'Monitoring',
		title: 'List broadcasts',
		method: 'GET',
		path: '/monitors/{id}/broadcasts',
		inPath: [{ name: 'id', kind: 'text', required: true, description: 'Monitor ID.' }],
		fields: [
			{ name: 'page', kind: 'number', description: 'Page number. Defaults to 1.' },
			{ name: 'limit', kind: 'number', description: 'Items per page. Defaults to 20.' },
			{
				name: 'live',
				kind: 'boolean',
				description: 'Only what is on air (`true`) or already ended (`false`).',
			},
			{ name: 'search', kind: 'text', description: 'Text to find in the title or category.' },
			{
				name: 'started_after',
				kind: 'text',
				description: 'Only broadcasts started at or after this time.',
			},
			{
				name: 'started_before',
				kind: 'text',
				description: 'Only broadcasts started before this time.',
			},
		],
		description:
			'Lists the broadcasts of a `live` monitor, newest first. One with `ended_at: null` is on air and gets new clips every 10 minutes.',
		items: 'broadcasts',
	},
	{
		id: 'getBroadcast',
		tag: 'Monitoring',
		title: 'Get a broadcast',
		method: 'GET',
		path: '/monitors/{id}/broadcasts/{broadcastId}',
		inPath: [
			{ name: 'id', kind: 'text', required: true, description: 'Monitor ID.' },
			{ name: 'broadcastId', kind: 'text', required: true, description: 'Broadcast ID.' },
		],
		fields: [],
		description:
			'Returns a broadcast with its clips, ratings and credits charged. While it is on air, `next_batch` says when the next clips land.',
	},
	{
		id: 'listBroadcastClipIds',
		tag: 'Monitoring',
		title: 'List broadcast clip IDs',
		method: 'GET',
		path: '/monitors/{id}/broadcasts/{broadcastId}/clips/ids',
		inPath: [
			{ name: 'id', kind: 'text', required: true, description: 'Monitor ID.' },
			{ name: 'broadcastId', kind: 'text', required: true, description: 'Broadcast ID.' },
		],
		fields: [
			{ name: 'sort', kind: 'text', values: ['rating', 'duration', 'title', 'created_at'] },
			{ name: 'order', kind: 'text', values: ['asc', 'desc'] },
			{ name: 'min_rating', kind: 'number', description: 'Lowest `rating` to include.' },
			{ name: 'max_rating', kind: 'number', description: 'Highest `rating` to include.' },
			{
				name: 'post',
				kind: 'text',
				values: ['unposted', 'scheduled', 'posted'],
				description:
					'Only clips already `posted`, `scheduled` to post, or in no post (`unposted`).',
			},
			{ name: 'search', kind: 'text', description: 'Text to find in the title.' },
		],
		description:
			'Returns the IDs of every broadcast clip that matches the filters, unpaginated and in list order. Use it to pick clips for `apply_template` or a bulk delete.',
	},
	{
		id: 'listBroadcastClips',
		tag: 'Monitoring',
		title: 'List broadcast clips',
		method: 'GET',
		path: '/monitors/{id}/broadcasts/{broadcastId}/clips',
		inPath: [
			{ name: 'id', kind: 'text', required: true, description: 'Monitor ID.' },
			{ name: 'broadcastId', kind: 'text', required: true, description: 'Broadcast ID.' },
		],
		fields: [
			{ name: 'page', kind: 'number', description: 'Page number. Defaults to 1.' },
			{ name: 'limit', kind: 'number', description: 'Items per page. Defaults to 20.' },
			{ name: 'sort', kind: 'text', values: ['rating', 'duration', 'title', 'created_at'] },
			{ name: 'order', kind: 'text', values: ['asc', 'desc'] },
			{ name: 'min_rating', kind: 'number', description: 'Lowest `rating` to include.' },
			{ name: 'max_rating', kind: 'number', description: 'Highest `rating` to include.' },
			{
				name: 'post',
				kind: 'text',
				values: ['unposted', 'scheduled', 'posted'],
				description:
					'Only clips already `posted`, `scheduled` to post, or in no post (`unposted`).',
			},
			{ name: 'search', kind: 'text', description: 'Text to find in the title.' },
		],
		description:
			'Lists the clips of a broadcast, best rated first. While it is on air, new clips land every 10 minutes. Answers `410` once the recording was deleted.',
		items: 'clips',
	},
	{
		id: 'applyBroadcastTemplate',
		tag: 'Monitoring',
		title: 'Apply a template to broadcast clips',
		method: 'POST',
		path: '/monitors/{id}/broadcasts/{broadcastId}/clips/apply_template',
		inPath: [
			{ name: 'id', kind: 'text', required: true, description: 'Monitor ID.' },
			{ name: 'broadcastId', kind: 'text', required: true, description: 'Broadcast ID.' },
		],
		fields: [
			{
				name: 'template_id',
				kind: 'text',
				required: true,
				description: 'Template to apply, from `GET /templates`.',
			},
			{
				name: 'clip_ids',
				kind: 'text',
				list: true,
				description: 'Clips to apply it to. Defaults to every clip of the broadcast.',
			},
		],
		description:
			'Starts applying a template to all or some clips of a broadcast. To template every future clip, set `template_id` on the monitor instead. One batch runs at a time per account, so another answers `429`.',
	},
	{
		id: 'getBroadcastTemplateJob',
		tag: 'Monitoring',
		title: 'Get broadcast template progress',
		method: 'GET',
		path: '/monitors/{id}/broadcasts/{broadcastId}/clips/apply_template',
		inPath: [
			{ name: 'id', kind: 'text', required: true, description: 'Monitor ID.' },
			{ name: 'broadcastId', kind: 'text', required: true, description: 'Broadcast ID.' },
		],
		fields: [],
		description:
			'Returns the progress of the latest `apply_template` batch on this broadcast. It answers `404 NO_ACTIVE_JOB` once the batch is 10 minutes past its last update, and the clips keep their templates.',
	},
	{
		id: 'getBroadcastClip',
		tag: 'Monitoring',
		title: 'Get a broadcast clip',
		method: 'GET',
		path: '/monitors/{id}/broadcasts/{broadcastId}/clips/{clipId}',
		inPath: [
			{ name: 'id', kind: 'text', required: true, description: 'Monitor ID.' },
			{ name: 'broadcastId', kind: 'text', required: true, description: 'Broadcast ID.' },
			{ name: 'clipId', kind: 'text', required: true, description: 'Clip ID.' },
		],
		fields: [],
		description: 'Returns one clip of a broadcast. Answers `410` once the recording was deleted.',
	},
	{
		id: 'deleteBroadcastClip',
		tag: 'Monitoring',
		title: 'Delete a broadcast clip',
		method: 'DELETE',
		path: '/monitors/{id}/broadcasts/{broadcastId}/clips/{clipId}',
		inPath: [
			{ name: 'id', kind: 'text', required: true, description: 'Monitor ID.' },
			{ name: 'broadcastId', kind: 'text', required: true, description: 'Broadcast ID.' },
			{ name: 'clipId', kind: 'text', required: true, description: 'Clip ID.' },
		],
		fields: [],
		description:
			'Deletes a broadcast clip and its edit, keeping its renders. Answers `409 EDIT_HAS_SCHEDULED_POSTS` while it has a scheduled post.',
	},
	{
		id: 'deleteBroadcastClips',
		tag: 'Monitoring',
		title: 'Delete broadcast clips',
		method: 'POST',
		path: '/monitors/{id}/broadcasts/{broadcastId}/clips/bulk-delete',
		inPath: [
			{ name: 'id', kind: 'text', required: true, description: 'Monitor ID.' },
			{ name: 'broadcastId', kind: 'text', required: true, description: 'Broadcast ID.' },
		],
		fields: [
			{
				name: 'clip_ids',
				kind: 'text',
				list: true,
				required: true,
				description: 'Clips to delete, such as from `GET .../clips/ids`.',
			},
		],
		description:
			'Deletes many clips of a broadcast at once. Unknown IDs are ignored, and clips with a scheduled post are kept.',
	},
	{
		id: 'renderBroadcastClip',
		tag: 'Monitoring',
		title: 'Render a broadcast clip',
		method: 'POST',
		path: '/monitors/{id}/broadcasts/{broadcastId}/clips/{clipId}/render',
		inPath: [
			{ name: 'id', kind: 'text', required: true, description: 'Monitor ID.' },
			{ name: 'broadcastId', kind: 'text', required: true, description: 'Broadcast ID.' },
			{ name: 'clipId', kind: 'text', required: true, description: 'Clip ID.' },
		],
		fields: [],
		description:
			'Starts rendering a broadcast clip to MP4, with its template when it has one. Poll the returned `id` with `GET /renders/{renderId}`.',
	},
	{
		id: 'listStrategies',
		tag: 'Strategies',
		title: 'List strategies',
		method: 'GET',
		path: '/strategies',
		inPath: [],
		fields: [
			{
				name: 'filter',
				kind: 'text',
				values: ['mine', 'public'],
				description: "Only your own (`mine`) or CutPro's ready-made ones (`public`).",
			},
			{ name: 'search', kind: 'text', description: 'Text to find in the name or description.' },
		],
		description: "Lists CutPro's ready-made strategies first, then the workspace's own.",
		items: 'strategies',
	},
	{
		id: 'createStrategy',
		tag: 'Strategies',
		title: 'Create a strategy',
		method: 'POST',
		path: '/strategies',
		inPath: [],
		fields: [
			{
				name: 'name',
				kind: 'text',
				required: true,
				description: 'Strategy name, unique among yours.',
			},
			{
				name: 'description',
				kind: 'text',
				description: 'A note for you. The AI does not read it.',
			},
			{
				name: 'clip_focus',
				kind: 'text',
				description: 'What the AI should look for when picking moments, in your own words.',
			},
			{ name: 'title_style', kind: 'text', description: 'How the clip titles should be written.' },
			{
				name: 'clip_min_length',
				kind: 'number',
				required: true,
				description: 'Shortest clip, in seconds.',
			},
			{
				name: 'clip_max_length',
				kind: 'number',
				required: true,
				description: 'Longest clip, in seconds, at least 5 more than `clip_min_length`.',
			},
			{
				name: 'translate_to',
				kind: 'text',
				description:
					'Language code (ISO 639-1) to translate the captions into, at an extra cost per submission. Omit to keep the spoken language.',
			},
		],
		description:
			'Saves how clips are picked, titled and sized. Needs a plan with custom strategies.',
	},
	{
		id: 'getStrategy',
		tag: 'Strategies',
		title: 'Get a strategy',
		method: 'GET',
		path: '/strategies/{id}',
		inPath: [{ name: 'id', kind: 'text', required: true, description: 'Strategy ID.' }],
		fields: [],
		description: "Returns one of the workspace's strategies or of CutPro's ready-made ones.",
	},
	{
		id: 'updateStrategy',
		tag: 'Strategies',
		title: 'Update a strategy',
		method: 'PATCH',
		path: '/strategies/{id}',
		inPath: [{ name: 'id', kind: 'text', required: true, description: 'Strategy ID.' }],
		fields: [
			{ name: 'name', kind: 'text', description: 'Strategy name, unique among yours.' },
			{
				name: 'description',
				kind: 'text',
				description: 'A note for you. The AI does not read it.',
			},
			{
				name: 'clip_focus',
				kind: 'text',
				description: 'What the AI should look for when picking moments, in your own words.',
			},
			{ name: 'title_style', kind: 'text', description: 'How the clip titles should be written.' },
			{ name: 'clip_min_length', kind: 'number', description: 'Shortest clip, in seconds.' },
			{
				name: 'clip_max_length',
				kind: 'number',
				description: 'Longest clip, in seconds, at least 5 more than `clip_min_length`.',
			},
			{
				name: 'translate_to',
				kind: 'text',
				description:
					'Language code (ISO 639-1) to translate the captions into, at an extra cost per submission. Omit to keep the spoken language.',
			},
		],
		description:
			'Changes only the fields sent. Submissions already made keep the settings they ran with.',
	},
	{
		id: 'deleteStrategy',
		tag: 'Strategies',
		title: 'Delete a strategy',
		method: 'DELETE',
		path: '/strategies/{id}',
		inPath: [{ name: 'id', kind: 'text', required: true, description: 'Strategy ID.' }],
		fields: [],
		description: 'Deletes a strategy. Answers `409 STRATEGY_IN_USE` while a monitor uses it.',
	},
	{
		id: 'deleteStrategies',
		tag: 'Strategies',
		title: 'Delete strategies',
		method: 'POST',
		path: '/strategies/bulk-delete',
		inPath: [],
		fields: [
			{
				name: 'strategy_ids',
				kind: 'text',
				list: true,
				required: true,
				description: 'Strategies to delete, up to 100. Repeated IDs count once.',
			},
		],
		description: 'Deletes many strategies at once. One a monitor uses comes back in `failed`.',
	},
	{
		id: 'listTemplates',
		tag: 'Templates',
		title: 'List templates',
		method: 'GET',
		path: '/templates',
		inPath: [],
		fields: [
			{ name: 'page', kind: 'number', description: 'Page number. Defaults to 1.' },
			{ name: 'limit', kind: 'number', description: 'Items per page. Defaults to 20.' },
			{ name: 'search', kind: 'text', description: 'Text to find in the name or description.' },
			{
				name: 'category',
				kind: 'text',
				values: [
					'podcast',
					'gaming',
					'tutorial',
					'social',
					'business',
					'creative',
					'sports',
					'music',
					'news',
					'custom',
				],
			},
			{ name: 'aspect_ratio', kind: 'text', values: ['9:16', '1:1', '16:9', '4:3', '2:1', '3:4'] },
			{ name: 'filter', kind: 'text', values: ['mine', 'public'] },
			{ name: 'sort', kind: 'text', values: ['recent', 'most_recent', 'name'] },
		],
		description:
			"Lists your editing templates, or CutPro's public ones with `filter=public`. Pass a template's `id` to `apply_template`.",
		items: 'templates',
	},
	{
		id: 'createTemplate',
		tag: 'Templates',
		title: 'Create a template',
		method: 'POST',
		path: '/templates',
		inPath: [],
		fields: [
			{ name: 'name', kind: 'text', required: true },
			{ name: 'description', kind: 'text' },
			{
				name: 'category',
				kind: 'text',
				values: [
					'podcast',
					'gaming',
					'tutorial',
					'social',
					'business',
					'creative',
					'sports',
					'music',
					'news',
					'custom',
				],
			},
			{ name: 'tags', kind: 'text', list: true },
			{
				name: 'document',
				kind: 'json',
				required: true,
				example:
					'{"AspectRatio":"9:16","Speed":1,"Volume":1,"SubtitleDisplayConfig":{"WordsPerGroup":1,"MaxGapBetweenWords":1},"AutoAddCaptions":true,"SubtitleSettings":{},"AutoCropping":{"FramingMode":"fit-slot","DisableCameraMotion":true,"Layouts":["fill"]},"ElementPresets":{"Elements":[{}]}}',
				description:
					"What the template applies: format, captions, framing and elements, in the editor's own field names. Start from the `document` of `GET /templates/{id}`, change what you need and send it back. `ElementPresets.ElementsVersion` is always `2`, and `ElementPresets.SubtitlePreset` is required.",
			},
		],
		description:
			'Saves a private template in the workspace. To copy one, send the `document` of `GET /templates/{id}`.',
	},
	{
		id: 'getTemplate',
		tag: 'Templates',
		title: 'Get a template',
		method: 'GET',
		path: '/templates/{id}',
		inPath: [{ name: 'id', kind: 'text', required: true, description: 'Template ID.' }],
		fields: [],
		description:
			"Returns one of the workspace's templates, or a public one, with the `document` it applies.",
	},
	{
		id: 'updateTemplate',
		tag: 'Templates',
		title: 'Update a template',
		method: 'PATCH',
		path: '/templates/{id}',
		inPath: [{ name: 'id', kind: 'text', required: true, description: 'Template ID.' }],
		fields: [
			{ name: 'name', kind: 'text' },
			{ name: 'description', kind: 'text' },
			{
				name: 'category',
				kind: 'text',
				values: [
					'podcast',
					'gaming',
					'tutorial',
					'social',
					'business',
					'creative',
					'sports',
					'music',
					'news',
					'custom',
				],
			},
			{ name: 'tags', kind: 'text', list: true },
			{
				name: 'document',
				kind: 'json',
				example:
					'{"AspectRatio":"9:16","Speed":1,"Volume":1,"SubtitleDisplayConfig":{"WordsPerGroup":1,"MaxGapBetweenWords":1},"AutoAddCaptions":true,"SubtitleSettings":{},"AutoCropping":{"FramingMode":"fit-slot","DisableCameraMotion":true,"Layouts":["fill"]},"ElementPresets":{"Elements":[{}]}}',
				description:
					"What the template applies: format, captions, framing and elements, in the editor's own field names. Start from the `document` of `GET /templates/{id}`, change what you need and send it back. `ElementPresets.ElementsVersion` is always `2`, and `ElementPresets.SubtitlePreset` is required.",
			},
		],
		description:
			'Changes only the fields sent, and only those present in `document`. Clips already edited with it stay as they are. A public template cannot be changed: copy it first.',
	},
	{
		id: 'deleteTemplate',
		tag: 'Templates',
		title: 'Delete a template',
		method: 'DELETE',
		path: '/templates/{id}',
		inPath: [{ name: 'id', kind: 'text', required: true, description: 'Template ID.' }],
		fields: [],
		description:
			"Deletes one of the workspace's templates. Clips already edited with it stay as they are.",
	},
	{
		id: 'deleteTemplates',
		tag: 'Templates',
		title: 'Delete templates',
		method: 'POST',
		path: '/templates/bulk-delete',
		inPath: [],
		fields: [
			{
				name: 'template_ids',
				kind: 'text',
				list: true,
				required: true,
				description: 'Templates to delete, up to 100. Repeated IDs count once.',
			},
		],
		description:
			"Deletes many of the workspace's templates at once. Clips already edited with them stay as they are.",
	},
	{
		id: 'editQuickstart',
		tag: 'Edits',
		title: 'Editing manual',
		method: 'GET',
		path: '/edits/quickstart',
		inPath: [],
		fields: [],
		description:
			'Read once before editing: units, element aliases, how to target elements, every `editSequence` command with its fields, the analyses and the jobs. The text is in Portuguese.',
	},
	{
		id: 'searchEditLibrary',
		tag: 'Edits',
		title: "Search the editor's libraries",
		method: 'GET',
		path: '/edits/{edit_id}/library',
		inPath: [
			{
				name: 'edit_id',
				kind: 'text',
				required: true,
				description: 'Edit ID, from a clip, a render or a post item.',
			},
		],
		fields: [
			{
				name: 'sequence_id',
				kind: 'text',
				description: 'Sequence ID from `listEditSequences`. Default: the main sequence.',
			},
			{
				name: 'kind',
				kind: 'text',
				required: true,
				values: ['music', 'sfx', 'image', 'font', 'scene'],
			},
			{
				name: 'query',
				kind: 'text',
				description: 'Mood, genre, title or name piece. Empty lists highlights.',
			},
		],
		description:
			'Music, sound effects, stock images, fonts or ready-made scenes, with the IDs the add commands of `editSequence` take.',
	},
	{
		id: 'describeEdit',
		tag: 'Edits',
		title: 'Describe a sequence',
		method: 'GET',
		path: '/edits/{edit_id}/describe',
		inPath: [
			{
				name: 'edit_id',
				kind: 'text',
				required: true,
				description: 'Edit ID, from a clip, a render or a post item.',
			},
		],
		fields: [
			{
				name: 'sequence_id',
				kind: 'text',
				description: 'Sequence ID from `listEditSequences`. Default: the main sequence.',
			},
			{ name: 'from', kind: 'number', description: 'Only elements visible from this second on.' },
			{ name: 'to', kind: 'number', description: 'Only elements visible up to this second.' },
			{
				name: 'kinds',
				kind: 'text',
				list: true,
				values: ['video', 'image', 'audio', 'shape', 'text', 'subtitle', 'group'],
				description: 'Only these element types.',
			},
		],
		description:
			'The timeline in a few tokens: one line per element with its alias, type, time, track and on-screen box, plus warnings about hidden captions. Filter by time window and element type.',
	},
	{
		id: 'getEditElement',
		tag: 'Edits',
		title: 'Get one element',
		method: 'GET',
		path: '/edits/{edit_id}/elements/{element}',
		inPath: [
			{
				name: 'edit_id',
				kind: 'text',
				required: true,
				description: 'Edit ID, from a clip, a render or a post item.',
			},
			{
				name: 'element',
				kind: 'text',
				required: true,
				description: 'Element alias from `describeEdit`.',
			},
		],
		fields: [
			{
				name: 'sequence_id',
				kind: 'text',
				description: 'Sequence ID from `listEditSequences`. Default: the main sequence.',
			},
		],
		description:
			'One element in full, as JSON, with its current framing; the field names are the ones `update_element` takes.',
	},
	{
		id: 'analyzeEdit',
		tag: 'Edits',
		title: 'Analyze a sequence',
		method: 'GET',
		path: '/edits/{edit_id}/analyze',
		inPath: [
			{
				name: 'edit_id',
				kind: 'text',
				required: true,
				description: 'Edit ID, from a clip, a render or a post item.',
			},
		],
		fields: [
			{
				name: 'sequence_id',
				kind: 'text',
				description: 'Sequence ID from `listEditSequences`. Default: the main sequence.',
			},
			{
				name: 'kind',
				kind: 'text',
				required: true,
				values: ['transcript', 'silences', 'scenes', 'speakers', 'audio', 'frames', 'layout'],
				description:
					'transcript: speech with times (query searches it); silences: stretches with no speech; scenes: shot changes; speakers: faces and who talks; audio: silence, speech, peaks or events of one element; frames: what the export shows at a few instants of the window, described, with the words spoken there; layout: the box of every element on screen at fromSeconds, in canvas px.',
			},
			{ name: 'query', kind: 'text', description: 'transcript: text to find.' },
			{ name: 'id', kind: 'text', description: 'Element alias. Required by scenes and audio.' },
			{ name: 'fromSeconds', kind: 'number', description: 'Window start, timeline seconds.' },
			{ name: 'toSeconds', kind: 'number', description: 'Window end, timeline seconds.' },
			{
				name: 'minSeconds',
				kind: 'number',
				description: 'silences and audio: ignore shorter stretches.',
			},
			{
				name: 'what',
				kind: 'text',
				values: ['silence', 'speech', 'peaks', 'events'],
				description: 'audio: what to measure. Default silence.',
			},
		],
		description:
			"Speech with times (search it with `query`), silent stretches, scene cuts, faces and who speaks, or one element's audio, in timeline seconds.",
	},
	{
		id: 'editSequence',
		tag: 'Edits',
		title: 'Edit a sequence by commands',
		method: 'POST',
		path: '/edits/{edit_id}/edit',
		inPath: [
			{
				name: 'edit_id',
				kind: 'text',
				required: true,
				description: 'Edit ID, from a clip, a render or a post item.',
			},
		],
		fields: [
			{
				name: 'sequence_id',
				kind: 'text',
				description: 'Sequence ID from `listEditSequences`. Default: the main sequence.',
			},
			{ name: 'base', kind: 'text', description: 'The `revision` the commands were decided on.' },
			{
				name: 'commands',
				kind: 'json',
				required: true,
				example: '[{"cmd":"text"}]',
				description: 'Run in order, all or nothing.',
			},
		],
		description:
			'Runs commands in order, all or nothing: a failing command changes nothing and answers its index, the fix and the closest valid names. Returns only what changed, the new `revision` and what looks wrong on screen. Pass the `revision` you read as `base` to refuse the batch when the sequence changed since. People with the edit open see the change right away, credited to this key.',
	},
	{
		id: 'previewEdit',
		tag: 'Edits',
		title: 'Preview a sequence',
		method: 'GET',
		path: '/edits/{edit_id}/preview',
		inPath: [
			{
				name: 'edit_id',
				kind: 'text',
				required: true,
				description: 'Edit ID, from a clip, a render or a post item.',
			},
		],
		fields: [
			{
				name: 'sequence_id',
				kind: 'text',
				description: 'Sequence ID from `listEditSequences`. Default: the main sequence.',
			},
			{ name: 'at', kind: 'number', list: true },
			{
				name: 'count',
				kind: 'number',
				description: 'Evenly spaced frames when `at` is absent. Default 6.',
			},
		],
		description:
			"One low-resolution image of the sequence at several instants: source frames placed in each element's box, with text, captions and shapes drawn over them and every element labeled by alias. Filters, masks and effects are not drawn.",
	},
	{
		id: 'startEditJob',
		tag: 'Edits',
		title: 'Start an editing job',
		method: 'POST',
		path: '/edits/{edit_id}/jobs',
		inPath: [
			{
				name: 'edit_id',
				kind: 'text',
				required: true,
				description: 'Edit ID, from a clip, a render or a post item.',
			},
		],
		fields: [
			{
				name: 'sequence_id',
				kind: 'text',
				description: 'Sequence ID from `listEditSequences`. Default: the main sequence.',
			},
			{
				name: 'kind',
				kind: 'text',
				required: true,
				values: ['captions', 'translation', 'silences', 'reframe', 'template', 'cutout'],
			},
			{
				name: 'language',
				kind: 'text',
				description:
					'translation: target language code (en, es, pt...). captions: the spoken language, when known.',
			},
			{ name: 'template', kind: 'text', description: 'template: template ID from list_templates.' },
			{
				name: 'credits',
				kind: 'number',
				description: 'The price the first call quoted, to run a job that costs credits.',
			},
		],
		description:
			'Captions from speech, caption translation, silence cut, auto reframe or a template, on the whole sequence. A job that costs credits first answers `quote` with the price and runs when called again with that `credits`; `processing` is followed with `getEditJob`, then this call again applies the result at no new cost.',
	},
	{
		id: 'getEditJob',
		tag: 'Edits',
		title: 'Get an editing job',
		method: 'GET',
		path: '/edits/{edit_id}/jobs/{kind}',
		inPath: [
			{
				name: 'edit_id',
				kind: 'text',
				required: true,
				description: 'Edit ID, from a clip, a render or a post item.',
			},
			{
				name: 'kind',
				kind: 'text',
				required: true,
				values: ['captions', 'translation', 'silences', 'reframe', 'template', 'cutout'],
			},
		],
		fields: [
			{
				name: 'sequence_id',
				kind: 'text',
				description: 'Sequence ID from `listEditSequences`. Default: the main sequence.',
			},
			{
				name: 'language',
				kind: 'text',
				description:
					'translation: target language code (en, es, pt...). captions: the spoken language, when known.',
			},
		],
		description:
			'Where captions or a translation stand for this sequence: `processing` while the worker runs, `ready` to apply with `startEditJob`, `missing` when it was never started.',
	},
	{
		id: 'listEditSequences',
		tag: 'Edits',
		title: "List an edit's sequences",
		method: 'GET',
		path: '/edits/{edit_id}/sequences',
		inPath: [
			{
				name: 'edit_id',
				kind: 'text',
				required: true,
				description: 'Edit ID, from a clip, a render or a post item.',
			},
		],
		fields: [],
		description:
			'The timelines of one edit, main first: the main one is what renders and posts use, the others are versions such as a vertical cut.',
		items: 'items',
	},
	{
		id: 'getEditSequence',
		tag: 'Edits',
		title: 'Get a sequence',
		method: 'GET',
		path: '/edits/{edit_id}/sequences/{sequence_id}',
		inPath: [
			{
				name: 'edit_id',
				kind: 'text',
				required: true,
				description: 'Edit ID, from a clip, a render or a post item.',
			},
			{
				name: 'sequence_id',
				kind: 'text',
				required: true,
				description:
					"Sequence ID, from `GET /edits/{edit_id}/sequences`. The main sequence has the edit's own ID.",
			},
		],
		fields: [],
		description:
			'The whole document of one sequence and its `revision`, which `POST /edits/{edit_id}/sequences/{sequence_id}/ops` takes as `base`.',
	},
	{
		id: 'applyEditOps',
		tag: 'Edits',
		title: 'Edit a sequence',
		method: 'POST',
		path: '/edits/{edit_id}/sequences/{sequence_id}/ops',
		inPath: [
			{
				name: 'edit_id',
				kind: 'text',
				required: true,
				description: 'Edit ID, from a clip, a render or a post item.',
			},
			{
				name: 'sequence_id',
				kind: 'text',
				required: true,
				description:
					"Sequence ID, from `GET /edits/{edit_id}/sequences`. The main sequence has the edit's own ID.",
			},
		],
		fields: [
			{
				name: 'base',
				kind: 'text',
				required: true,
				description: 'The `revision` the batch was made on.',
			},
			{
				name: 'patch',
				kind: 'json',
				required: true,
				example: '{"Ops":[{"Op":"text"}]}',
				description:
					'Operations applied in order, all or none. `Op` is one of `AddElements` (`Elements`), `ReplaceElements` (`Elements`, each replacing the element with its `Id`), `RemoveElements` (`Ids`), `SetTracks` (`Tracks`, `{ Hidden, Muted }` per track), `PutSubtitleStyles` (`Styles`), `RemoveSubtitleStyles` (`Hashes`), `SetSubtitleDisplayConfig` (`Config`) and `SetSettings` (`AspectRatio`, `Speed`, `Volume`). Elements have the shape `GET /edits/{edit_id}/sequences/{sequence_id}` returns.',
			},
		],
		description:
			'Applies a batch of operations to a sequence. Pass the `revision` you read as `base`: if someone changed the sequence since, the batch is still applied when nobody touched the same elements or settings, and `409 EDIT_CONFLICT` answers when someone did. `409 EDIT_OUTDATED` means the sequence changed in a way the batch cannot be applied on: read it again and resend. People with the edit open see the change right away, credited to this key.',
	},
	{
		id: 'listEditVersions',
		tag: 'Edits',
		title: "List a sequence's versions",
		method: 'GET',
		path: '/edits/{edit_id}/sequences/{sequence_id}/versions',
		inPath: [
			{
				name: 'edit_id',
				kind: 'text',
				required: true,
				description: 'Edit ID, from a clip, a render or a post item.',
			},
			{
				name: 'sequence_id',
				kind: 'text',
				required: true,
				description:
					"Sequence ID, from `GET /edits/{edit_id}/sequences`. The main sequence has the edit's own ID.",
			},
		],
		fields: [
			{ name: 'page', kind: 'number', description: 'Page number. Defaults to 1.' },
			{ name: 'limit', kind: 'number', description: 'Items per page. Defaults to 20.' },
		],
		description:
			"The sequence's history, newest first. A version is one author's changes with no long pause between them, cut every 10 minutes, at a restore and at a named version; `revision` is where it ended. `start` is the revision the history begins at. Changes made before the history existed are not listed.",
		items: 'versions',
	},
	{
		id: 'getEditVersion',
		tag: 'Edits',
		title: 'Get a sequence as it was',
		method: 'GET',
		path: '/edits/{edit_id}/sequences/{sequence_id}/versions/{revision}',
		inPath: [
			{
				name: 'edit_id',
				kind: 'text',
				required: true,
				description: 'Edit ID, from a clip, a render or a post item.',
			},
			{
				name: 'sequence_id',
				kind: 'text',
				required: true,
				description:
					"Sequence ID, from `GET /edits/{edit_id}/sequences`. The main sequence has the edit's own ID.",
			},
			{
				name: 'revision',
				kind: 'text',
				required: true,
				description:
					'A `revision` of the sequence, from `GET /edits/{edit_id}/sequences/{sequence_id}/versions`.',
			},
		],
		fields: [],
		description:
			'The whole document of the sequence at an earlier `revision`, in the shape `GET /edits/{edit_id}/sequences/{sequence_id}` returns.',
	},
	{
		id: 'restoreEditVersion',
		tag: 'Edits',
		title: 'Restore a version',
		method: 'POST',
		path: '/edits/{edit_id}/sequences/{sequence_id}/versions/{revision}/restore',
		inPath: [
			{
				name: 'edit_id',
				kind: 'text',
				required: true,
				description: 'Edit ID, from a clip, a render or a post item.',
			},
			{
				name: 'sequence_id',
				kind: 'text',
				required: true,
				description:
					"Sequence ID, from `GET /edits/{edit_id}/sequences`. The main sequence has the edit's own ID.",
			},
			{
				name: 'revision',
				kind: 'text',
				required: true,
				description:
					'A `revision` of the sequence, from `GET /edits/{edit_id}/sequences/{sequence_id}/versions`.',
			},
		],
		fields: [
			{
				name: 'base',
				kind: 'text',
				required: true,
				description: "The sequence's current `revision`.",
			},
		],
		description:
			"Brings the sequence's timeline back to an earlier `revision` as a new change, listed in its versions and undone by restoring the version before it. The cover stays as it is. Pass the sequence's current `revision` as `base`; `409 EDIT_CONFLICT` answers when it changed since. People with the edit open see the change right away.",
	},
	{
		id: 'listEditComments',
		tag: 'Edits',
		title: "List a sequence's comments",
		method: 'GET',
		path: '/edits/{edit_id}/sequences/{sequence_id}/comments',
		inPath: [
			{
				name: 'edit_id',
				kind: 'text',
				required: true,
				description: 'Edit ID, from a clip, a render or a post item.',
			},
			{
				name: 'sequence_id',
				kind: 'text',
				required: true,
				description:
					"Sequence ID, from `GET /edits/{edit_id}/sequences`. The main sequence has the edit's own ID.",
			},
		],
		fields: [
			{ name: 'status', kind: 'text', values: ['open', 'resolved'] },
			{ name: 'page', kind: 'number', description: 'Page number. Defaults to 1.' },
			{ name: 'limit', kind: 'number', description: 'Items per page. Defaults to 20.' },
		],
		description:
			'Comments pinned to a moment of the sequence (`time` in seconds, `end` for a range), in timeline order, each with its replies. `status` filters open or resolved threads; `open` counts the unresolved ones either way.',
		items: 'comments',
	},
	{
		id: 'createEditComment',
		tag: 'Edits',
		title: 'Comment on a sequence',
		method: 'POST',
		path: '/edits/{edit_id}/sequences/{sequence_id}/comments',
		inPath: [
			{
				name: 'edit_id',
				kind: 'text',
				required: true,
				description: 'Edit ID, from a clip, a render or a post item.',
			},
			{
				name: 'sequence_id',
				kind: 'text',
				required: true,
				description:
					"Sequence ID, from `GET /edits/{edit_id}/sequences`. The main sequence has the edit's own ID.",
			},
		],
		fields: [
			{ name: 'body', kind: 'text', required: true, description: 'Plain text.' },
			{
				name: 'time',
				kind: 'number',
				description: "Seconds on the sequence's timeline. Required unless `parent_id` is set.",
			},
			{ name: 'end', kind: 'number', description: 'End of a range, after `time`.' },
			{ name: 'element_id', kind: 'text', description: 'An element the comment is about.' },
			{
				name: 'parent_id',
				kind: 'text',
				description: "Reply to this comment's thread instead of starting one.",
			},
		],
		description:
			"Pins a comment to a moment of the sequence (`time`), or replies to a thread with `parent_id`. People with the edit open see it right away and the project's other people get a notice, credited to this key.",
	},
	{
		id: 'getEditComment',
		tag: 'Edits',
		title: 'Get a comment',
		method: 'GET',
		path: '/edits/{edit_id}/sequences/{sequence_id}/comments/{comment_id}',
		inPath: [
			{
				name: 'edit_id',
				kind: 'text',
				required: true,
				description: 'Edit ID, from a clip, a render or a post item.',
			},
			{
				name: 'sequence_id',
				kind: 'text',
				required: true,
				description:
					"Sequence ID, from `GET /edits/{edit_id}/sequences`. The main sequence has the edit's own ID.",
			},
			{
				name: 'comment_id',
				kind: 'text',
				required: true,
				description: 'Comment ID, from `GET /edits/{edit_id}/sequences/{sequence_id}/comments`.',
			},
		],
		fields: [],
		description: 'Returns a thread by its first comment, with every reply.',
		items: 'replies',
	},
	{
		id: 'updateEditComment',
		tag: 'Edits',
		title: 'Edit, resolve or reopen a comment',
		method: 'PATCH',
		path: '/edits/{edit_id}/sequences/{sequence_id}/comments/{comment_id}',
		inPath: [
			{
				name: 'edit_id',
				kind: 'text',
				required: true,
				description: 'Edit ID, from a clip, a render or a post item.',
			},
			{
				name: 'sequence_id',
				kind: 'text',
				required: true,
				description:
					"Sequence ID, from `GET /edits/{edit_id}/sequences`. The main sequence has the edit's own ID.",
			},
			{
				name: 'comment_id',
				kind: 'text',
				required: true,
				description: 'Comment ID, from `GET /edits/{edit_id}/sequences/{sequence_id}/comments`.',
			},
		],
		fields: [
			{ name: 'body', kind: 'text', description: 'Plain text.' },
			{ name: 'resolved', kind: 'boolean' },
		],
		description:
			'`body` changes a comment written with this key. `resolved` closes or reopens a thread, on its first comment only.',
	},
	{
		id: 'deleteEditComment',
		tag: 'Edits',
		title: 'Delete a comment',
		method: 'DELETE',
		path: '/edits/{edit_id}/sequences/{sequence_id}/comments/{comment_id}',
		inPath: [
			{
				name: 'edit_id',
				kind: 'text',
				required: true,
				description: 'Edit ID, from a clip, a render or a post item.',
			},
			{
				name: 'sequence_id',
				kind: 'text',
				required: true,
				description:
					"Sequence ID, from `GET /edits/{edit_id}/sequences`. The main sequence has the edit's own ID.",
			},
			{
				name: 'comment_id',
				kind: 'text',
				required: true,
				description: 'Comment ID, from `GET /edits/{edit_id}/sequences/{sequence_id}/comments`.',
			},
		],
		fields: [],
		description:
			"Deletes a comment written with this key; deleting a thread's first comment takes its replies with it.",
	},
	{
		id: 'deleteEditComments',
		tag: 'Edits',
		title: 'Delete comments',
		method: 'POST',
		path: '/edits/{edit_id}/sequences/{sequence_id}/comments/bulk-delete',
		inPath: [
			{
				name: 'edit_id',
				kind: 'text',
				required: true,
				description: 'Edit ID, from a clip, a render or a post item.',
			},
			{
				name: 'sequence_id',
				kind: 'text',
				required: true,
				description:
					"Sequence ID, from `GET /edits/{edit_id}/sequences`. The main sequence has the edit's own ID.",
			},
		],
		fields: [
			{
				name: 'comment_ids',
				kind: 'text',
				list: true,
				required: true,
				description: 'Comments to delete, up to 100. Repeated IDs count once.',
			},
		],
		description:
			"Deletes many comments written with this key at once; a thread's first comment takes its replies with it.",
	},
	{
		id: 'getRenderLimits',
		tag: 'Renders',
		title: 'Get render limits',
		method: 'GET',
		path: '/renders/limits',
		inPath: [],
		fields: [],
		description:
			"Returns the renders in progress and the plan's render limits. Renders past `max_concurrent` are accepted and wait in the queue.",
	},
	{
		id: 'createRender',
		tag: 'Renders',
		title: 'Render an edit',
		method: 'POST',
		path: '/renders',
		inPath: [],
		fields: [
			{
				name: 'edit_id',
				kind: 'text',
				required: true,
				description: 'Edit to render, from a clip, a render or a post item.',
			},
			{
				name: 'resolution',
				kind: 'text',
				values: ['1080p', '1440p', '2160p', '360p', '480p', '720p', '240p', '320p'],
				description:
					"Video height. `1080p` and up stop at the plan's `video_quality`; `360p` to `720p` are open to every plan. A GIF takes `240p`, `320p` or `480p`; an audio file ignores it. Defaults to `1080p`.",
			},
			{
				name: 'format',
				kind: 'text',
				values: ['mp4', 'mov', 'gif', 'mp3', 'wav', 'aac', 'flac'],
				description:
					'`mp4` (default) or `mov` for a video, `gif`, or `mp3`, `wav`, `aac`, `flac` for the audio alone.',
			},
			{
				name: 'codec',
				kind: 'text',
				values: ['h264', 'hevc', 'av1'],
				description:
					'Video only. `h264` (default) plays everywhere; `hevc` and `av1` make smaller files that take longer. `av1` does not go in a `mov`.',
			},
			{
				name: 'fps',
				kind: 'number',
				values: [30, 23.976, 24, 25, 29.97, 50, 59.94, 60],
				description:
					'Video only. Frames per second, 30 by default; `23.976`, `29.97` and `59.94` are exactly 24000/1001, 30000/1001 and 60000/1001.',
			},
			{
				name: 'bitrate',
				kind: 'text',
				values: ['recommended', 'lower', 'higher', 'custom'],
				description:
					'Video only. `recommended` (default), `lower`, `higher`, or `custom` with `bitrate_kbps`.',
			},
			{
				name: 'bitrate_kbps',
				kind: 'number',
				description:
					"A video's target in kbps (1000 to 100000), only with `bitrate: custom`. For `mp3` and `aac`, the audio bit rate: 128, 192, 256, 320, 320 by default for `mp3` and 192 for `aac`.",
			},
			{
				name: 'sample_rate',
				kind: 'number',
				values: [44100, 48000, 96000],
				description:
					'Audio file only. `44100` (default), `48000` or `96000` Hz; `mp3` stops at `48000`.',
			},
			{
				name: 'channels',
				kind: 'text',
				values: ['stereo', 'mono'],
				description: 'Audio file only. `stereo` (default) or `mono`.',
			},
			{
				name: 'bit_depth',
				kind: 'number',
				values: [16, 24],
				description:
					'`wav` and `flac` only. Bits per sample, 16 by default for `wav` and 24 for `flac`.',
			},
			{
				name: 'loudness',
				kind: 'boolean',
				description:
					'Level the sound to -14 LUFS, the loudness social networks play at. On by default for `mp4` and `mov`, off for audio formats; a GIF has no sound.',
			},
		],
		description:
			'Renders an edit to a video (MP4 by default, or MOV), a GIF or its audio alone. Edits never expire, so this makes a fresh file of any clip, however old. Each call makes one file: ask again with another `format` for the audio or a GIF of the same edit.',
	},
	{
		id: 'listRenders',
		tag: 'Renders',
		title: 'List renders',
		method: 'GET',
		path: '/renders',
		inPath: [],
		fields: [
			{ name: 'page', kind: 'number', description: 'Page number. Defaults to 1.' },
			{ name: 'limit', kind: 'number', description: 'Items per page. Defaults to 20.' },
			{ name: 'edit_id', kind: 'text', description: 'Only renders of this edit.' },
			{ name: 'search', kind: 'text', description: "Text to find in the edit's name." },
			{
				name: 'created_after',
				kind: 'text',
				description: 'Only what was created at or after this time.',
			},
			{
				name: 'created_before',
				kind: 'text',
				description: 'Only what was created before this time.',
			},
			{
				name: 'sort',
				kind: 'text',
				values: ['newest', 'oldest'],
				description: 'Sort order. Defaults to `newest`.',
			},
			{
				name: 'status',
				kind: 'text',
				values: [
					'processing',
					'completed',
					'failed',
					'cancelled',
					'expired',
					'posted',
					'not_posted',
				],
			},
		],
		description: "Lists the workspace's renders, newest first.",
		items: 'renders',
	},
	{
		id: 'createBulkDownload',
		tag: 'Renders',
		title: 'Create a bulk download',
		method: 'POST',
		path: '/renders/bulk-download',
		inPath: [],
		fields: [
			{
				name: 'render_ids',
				kind: 'text',
				list: true,
				required: true,
				description: 'Renders to include in the zip.',
			},
		],
		description:
			'Starts zipping up to 500 finished renders into one file. Poll the returned job until `status` is `completed`, then download the zip.',
	},
	{
		id: 'getBulkDownload',
		tag: 'Renders',
		title: 'Get a bulk download',
		method: 'GET',
		path: '/renders/bulk-download/{jobId}',
		inPath: [{ name: 'jobId', kind: 'text', required: true }],
		fields: [],
		description:
			'Returns the state of a bulk download. Poll it every 5 to 10 seconds until `status` is `completed`.',
	},
	{
		id: 'getRender',
		tag: 'Renders',
		title: 'Get a render',
		method: 'GET',
		path: '/renders/{renderId}',
		inPath: [{ name: 'renderId', kind: 'text', required: true }],
		fields: [],
		description:
			'Returns the status and progress of a render. Poll it every 5 to 10 seconds until `status` is `completed` or `failed`.',
	},
	{
		id: 'deleteRender',
		tag: 'Renders',
		title: 'Delete a render',
		method: 'DELETE',
		path: '/renders/{renderId}',
		inPath: [{ name: 'renderId', kind: 'text', required: true }],
		fields: [],
		description:
			'Cancels a render in progress, or deletes a finished one so it can no longer be fetched or downloaded.',
	},
	{
		id: 'deleteRenders',
		tag: 'Renders',
		title: 'Delete renders',
		method: 'POST',
		path: '/renders/bulk-delete',
		inPath: [],
		fields: [
			{
				name: 'render_ids',
				kind: 'text',
				list: true,
				required: true,
				description: 'Renders to delete, up to 1000. Repeated IDs count once.',
			},
		],
		description: 'Deletes many finished renders at once, and cancels the ones still in progress.',
	},
	{
		id: 'downloadRender',
		tag: 'Renders',
		title: 'Download a render',
		method: 'GET',
		path: '/renders/{renderId}/download',
		inPath: [{ name: 'renderId', kind: 'text', required: true }],
		fields: [],
		description:
			'Returns a URL to download the finished MP4, valid for one hour. Answers `409` while the render is still running: wait for `GET /renders/{renderId}` to say `completed`. Answers `410` once the file expired: render the `edit_id` again with `POST /renders`.',
	},
	{
		id: 'listConnections',
		tag: 'Connections',
		title: 'List connections',
		method: 'GET',
		path: '/connections',
		inPath: [],
		fields: [
			{ name: 'page', kind: 'number', description: 'Page number. Defaults to 1.' },
			{ name: 'limit', kind: 'number', description: 'Items per page. Defaults to 50.' },
			{
				name: 'platform',
				kind: 'text',
				values: [
					'youtube',
					'tiktok',
					'instagram',
					'bluesky',
					'threads',
					'linkedin',
					'pinterest',
					'facebook',
					'twitch',
					'kick',
					'discord',
					'twitter',
					'mastodon',
					'discordserver',
					'slack',
					'tumblr',
					'dailymotion',
					'carmedia',
					'telegram',
				],
			},
			{ name: 'status', kind: 'text', values: ['connected', 'disconnected', 'all'] },
			{
				name: 'missing_permissions',
				kind: 'boolean',
				description:
					'Only connected accounts with (`true`) or without (`false`) a missing optional permission.',
			},
			{ name: 'search', kind: 'text', description: 'Text to find in the username.' },
		],
		description:
			'Lists the social accounts of the workspace, with their profile and audience. Each `id` is a `connection_id` to post to.',
		items: 'connections',
	},
	{
		id: 'deleteConnections',
		tag: 'Connections',
		title: 'Disconnect connections',
		method: 'POST',
		path: '/connections/bulk-delete',
		inPath: [],
		fields: [
			{
				name: 'connection_ids',
				kind: 'text',
				list: true,
				required: true,
				description: 'Accounts to delete, up to 50. Repeated IDs count once.',
			},
		],
		description: 'Disconnects many social accounts at once and frees their slots in the plan.',
	},
	{
		id: 'deleteConnection',
		tag: 'Connections',
		title: 'Disconnect a connection',
		method: 'DELETE',
		path: '/connections/{id}',
		inPath: [{ name: 'id', kind: 'text', required: true }],
		fields: [],
		description:
			'Disconnects a social account from the workspace and frees its slot in the plan. Disconnecting an account that is already disconnected succeeds.',
	},
	{
		id: 'getConnection',
		tag: 'Connections',
		title: 'Get a connection',
		method: 'GET',
		path: '/connections/{id}',
		inPath: [{ name: 'id', kind: 'text', required: true }],
		fields: [],
		description:
			'Returns an account with its latest audience numbers, including one the network dropped. An account disconnected on purpose answers `CONNECTION_NOT_FOUND`.',
	},
	{
		id: 'getConnectionLink',
		tag: 'Connections',
		title: 'Create a connect link',
		method: 'POST',
		path: '/connections/link',
		inPath: [],
		fields: [
			{
				name: 'platform',
				kind: 'text',
				required: true,
				values: [
					'youtube',
					'tiktok',
					'instagram',
					'bluesky',
					'threads',
					'linkedin',
					'pinterest',
					'facebook',
					'twitch',
					'kick',
					'discord',
					'twitter',
					'mastodon',
					'discordserver',
					'slack',
					'tumblr',
					'dailymotion',
					'carmedia',
				],
				description:
					"`discord` is a person's profile and `discordserver` a server to post to. Telegram connects through `POST /connections/telegram` instead.",
			},
			{
				name: 'return_url',
				kind: 'text',
				description:
					'Where the browser goes when done, with `status`, `platform`, comma-separated `connection_ids`, `code` on errors and your `state` in the query. `http` only works on localhost. Defaults to cut.pro.',
			},
			{
				name: 'state',
				kind: 'text',
				description: "Any value you want back on `return_url`, such as your client's ID.",
			},
			{
				name: 'connection_id',
				kind: 'text',
				description:
					'Connection to reconnect, keeping its ID and scheduled posts, instead of adding an account.',
			},
			{
				name: 'instance',
				kind: 'text',
				description:
					'Mastodon only: the server the account lives on, such as `mastodon.social`. Not needed to reconnect.',
			},
		],
		description:
			"Returns a link that opens the network's sign-in and connects the account to this workspace. Whoever opens it needs no cut.pro account, so you can send it to your own clients.",
	},
	{
		id: 'createTelegramCode',
		tag: 'Connections',
		title: 'Create a Telegram code',
		method: 'POST',
		path: '/connections/telegram',
		inPath: [],
		fields: [],
		description: 'Starts connecting a Telegram channel or group, which has no sign-in page.',
	},
	{
		id: 'confirmTelegramConnection',
		tag: 'Connections',
		title: 'Confirm a Telegram chat',
		method: 'POST',
		path: '/connections/telegram/confirm',
		inPath: [],
		fields: [],
		description:
			'Connects the channel or group where the code was posted. While it answers `TELEGRAM_CODE_NOT_SEEN`, wait a few seconds and call it again.',
	},
	{
		id: 'createPost',
		tag: 'Posts',
		title: 'Create a post',
		method: 'POST',
		path: '/posts',
		inPath: [],
		fields: [
			{
				name: 'videos',
				kind: 'json',
				required: true,
				example:
					'[{"targets":[{"connection_id":"132845354178691072","metadata":{"tiktok":{"title":"He actually did it. Three hours, one HP left. #gaming #clips","privacyLevel":"PUBLIC_TO_EVERYONE","disableDuet":false,"disableComment":false,"disableStitch":false}}}]}]',
				description: 'What to publish: a clip, images or both, each with the accounts to post to.',
			},
			{
				name: 'scheduled_at',
				kind: 'text',
				description: 'When to publish, in the future. Omit to publish now.',
			},
		],
		description:
			'Publishes clips or images to one or more connected accounts, now or at `scheduled_at`. Poll `GET /posts/{id}` until every item is `completed` or `failed`.',
	},
	{
		id: 'listPosts',
		tag: 'Posts',
		title: 'List posts',
		method: 'GET',
		path: '/posts',
		inPath: [],
		fields: [
			{ name: 'page', kind: 'number', description: 'Page number. Defaults to 1.' },
			{ name: 'limit', kind: 'number', description: 'Items per page. Defaults to 20.' },
			{
				name: 'status',
				kind: 'text',
				values: ['pending', 'processing', 'completed', 'partial', 'failed', 'cancelled'],
			},
			{
				name: 'platform',
				kind: 'text',
				values: [
					'youtube',
					'tiktok',
					'instagram',
					'bluesky',
					'threads',
					'linkedin',
					'pinterest',
					'facebook',
					'carmedia',
					'twitter',
					'telegram',
					'mastodon',
					'discordserver',
					'dailymotion',
					'tumblr',
					'slack',
				],
			},
			{ name: 'connection_id', kind: 'text', description: 'Only posts that go to this account.' },
			{ name: 'edit_id', kind: 'text', description: 'Only posts of this edit.' },
			{
				name: 'scheduled_after',
				kind: 'text',
				description: 'Only posts scheduled at or after this time.',
			},
			{
				name: 'scheduled_before',
				kind: 'text',
				description: 'Only posts scheduled before this time.',
			},
			{
				name: 'created_after',
				kind: 'text',
				description: 'Only what was created at or after this time.',
			},
			{
				name: 'created_before',
				kind: 'text',
				description: 'Only what was created before this time.',
			},
		],
		description: "Lists the workspace's posts, newest first, with the status of each item.",
		items: 'posts',
	},
	{
		id: 'writePostDescription',
		tag: 'Posts',
		title: 'Write a description',
		method: 'POST',
		path: '/posts/description',
		inPath: [],
		fields: [
			{
				name: 'edit_id',
				kind: 'text',
				description: 'Edit of the clip being posted. Its speech is the main material.',
			},
			{ name: 'image_ids', kind: 'text', list: true, description: 'Images of a photo post.' },
			{
				name: 'title',
				kind: 'text',
				description: 'What the post is about, when there is no clip or as extra context.',
			},
			{
				name: 'platforms',
				kind: 'text',
				list: true,
				required: true,
				description: 'Networks the text is for, such as `tiktok`.',
			},
			{
				name: 'style',
				kind: 'json',
				example:
					'{"tone":"auto","length":"short","hashtags":3,"emojis":true,"language":"en","instructions":"Short and punchy, end with a question","template":"{{hook}}\\n\\n{{body}}\\n\\n{{cta}}\\n\\n{{hashtags}}"}',
			},
			{
				name: 'preset_id',
				kind: 'text',
				description: 'Saved style from `GET /posts/description/presets`.',
			},
			{
				name: 'prompt',
				kind: 'text',
				description: 'What to write, in your own words. It overrides the style.',
			},
			{ name: 'current_text', kind: 'text', description: 'Text to rewrite with `prompt`.' },
		],
		description:
			"Writes the post text for each network from the clip's speech, the images or a title, ready for the `metadata` of `POST /posts`. It usually costs 0 or 1 credit.",
	},
	{
		id: 'listDescriptionPresets',
		tag: 'Posts',
		title: 'List description styles',
		method: 'GET',
		path: '/posts/description/presets',
		inPath: [],
		fields: [],
		description:
			"Lists the workspace's saved styles for `POST /posts/description`, and the default one.",
		items: 'presets',
	},
	{
		id: 'saveDescriptionPresets',
		tag: 'Posts',
		title: 'Save description styles',
		method: 'PUT',
		path: '/posts/description/presets',
		inPath: [],
		fields: [
			{
				name: 'presets',
				kind: 'json',
				required: true,
				example:
					'[{"id":"132845355672252416","name":"Casual with emojis","style":{"tone":"auto","length":"short","hashtags":3,"emojis":true,"language":"en","instructions":"Short and punchy, end with a question","template":"{{hook}}\\n\\n{{body}}\\n\\n{{cta}}\\n\\n{{hashtags}}"}}]',
			},
			{ name: 'default_preset_id', kind: 'text', required: true },
		],
		description:
			'Replaces the whole list of styles. Every `id` must be unique and `default_preset_id` must be in the list.',
	},
	{
		id: 'listUsedHashtags',
		tag: 'Posts',
		title: 'List used hashtags',
		method: 'GET',
		path: '/posts/hashtags',
		inPath: [],
		fields: [
			{
				name: 'q',
				kind: 'text',
				description: 'Only hashtags starting with this, with or without `#`.',
			},
		],
		description: 'Returns up to 20 hashtags from your last 500 posts, most used first.',
	},
	{
		id: 'getPostUsage',
		tag: 'Posts',
		title: 'Get posting usage',
		method: 'GET',
		path: '/posts/usage',
		inPath: [],
		fields: [],
		description:
			"Returns how many posts each account has today and how many more it can take. Days follow the key owner's timezone, and scheduled posts count on the day they go out.",
		items: 'connections',
	},
	{
		id: 'getPostAvailability',
		tag: 'Posts',
		title: 'Get posting availability',
		method: 'GET',
		path: '/posts/availability',
		inPath: [],
		fields: [
			{
				name: 'connection_ids',
				kind: 'text',
				required: true,
				description: 'Comma-separated connection IDs.',
			},
			{ name: 'from', kind: 'text', required: true, description: 'First day, as `YYYY-MM-DD`.' },
			{ name: 'to', kind: 'text', required: true, description: 'Last day, as `YYYY-MM-DD`.' },
		],
		description:
			'Returns how many posts each account has on each day of a range, to find days with room before scheduling. Ranges stop at 92 days.',
		items: 'connections',
	},
	{
		id: 'getBestPostTime',
		tag: 'Posts',
		title: 'Get best times',
		method: 'GET',
		path: '/posts/best-time',
		inPath: [],
		fields: [
			{
				name: 'connection_ids',
				kind: 'text',
				required: true,
				description: 'Up to 10 comma-separated connection IDs.',
			},
		],
		description:
			'Suggests when each account should post next: the next full hour, moved past the night when its followers are offline. Accounts that cannot post are left out.',
		items: 'connections',
	},
	{
		id: 'getPost',
		tag: 'Posts',
		title: 'Get a post',
		method: 'GET',
		path: '/posts/{id}',
		inPath: [{ name: 'id', kind: 'text', required: true }],
		fields: [],
		description:
			'Returns a post and the status of every item. Poll it until each item is `completed` or `failed`.',
		items: 'items',
	},
	{
		id: 'cancelPost',
		tag: 'Posts',
		title: 'Cancel a post',
		method: 'DELETE',
		path: '/posts/{id}',
		inPath: [{ name: 'id', kind: 'text', required: true }],
		fields: [
			{
				name: 'edit_id',
				kind: 'text',
				description: 'Cancel only the items of this edit, when the post has several.',
			},
		],
		description:
			'Cancels every item not published yet. Items already published stay live on their network.',
	},
	{
		id: 'updatePost',
		tag: 'Posts',
		title: 'Update a post',
		method: 'PATCH',
		path: '/posts/{id}',
		inPath: [{ name: 'id', kind: 'text', required: true }],
		fields: [
			{
				name: 'scheduled_at',
				kind: 'text',
				description:
					'New time, at least 1 minute ahead, or `null` to publish now. Once some items went out, only a future time is taken.',
			},
			{
				name: 'items',
				kind: 'json',
				example:
					'[{"connection_id":"132845354178691072","metadata":{"tiktok":{"title":"He actually did it. Three hours, one HP left. #gaming #clips","privacyLevel":"PUBLIC_TO_EVERYONE","disableDuet":false,"disableComment":false,"disableStitch":false}}}]',
			},
		],
		description:
			'Changes the time or the items of a post that are not published yet. Send `scheduled_at`, `items` or both.',
	},
	{
		id: 'cancelPosts',
		tag: 'Posts',
		title: 'Cancel posts',
		method: 'POST',
		path: '/posts/bulk-delete',
		inPath: [],
		fields: [
			{
				name: 'post_ids',
				kind: 'text',
				list: true,
				required: true,
				description: 'Posts to delete, up to 100. Repeated IDs count once.',
			},
		],
		description:
			'Cancels every item not published yet of many posts at once. Items already published stay live on their network.',
	},
	{
		id: 'reschedulePostItems',
		tag: 'Posts',
		title: 'Reschedule items',
		method: 'POST',
		path: '/posts/{id}/reschedule',
		inPath: [{ name: 'id', kind: 'text', required: true, description: 'Post ID.' }],
		fields: [
			{
				name: 'item_ids',
				kind: 'text',
				list: true,
				required: true,
				description: "Items to move, from the post's `items`.",
			},
			{
				name: 'scheduled_at',
				kind: 'text',
				required: true,
				description: 'New time of the earliest item, at least 1 minute ahead.',
			},
		],
		description:
			'Moves waiting items so the earliest goes out at `scheduled_at`, keeping the spacing between them. To change accounts or texts, use `PATCH /posts/{id}`.',
	},
	{
		id: 'publishPost',
		tag: 'Posts',
		title: 'Publish a post',
		method: 'POST',
		path: '/posts/{id}/publish',
		inPath: [{ name: 'id', kind: 'text', required: true }],
		fields: [],
		description:
			'Publishes a `pending` or `failed` post right away, such as a scheduled post you want out early.',
	},
	{
		id: 'retryPostItem',
		tag: 'Posts',
		title: 'Retry an item',
		method: 'POST',
		path: '/posts/{id}/items/{itemId}/retry',
		inPath: [
			{ name: 'id', kind: 'text', required: true },
			{ name: 'itemId', kind: 'text', required: true },
		],
		fields: [],
		description: 'Publishes a `failed` item again, clearing its `error_code` and `render_id`.',
	},
	{
		id: 'deletePostItems',
		tag: 'Posts',
		title: 'Delete post items',
		method: 'POST',
		path: '/posts/{id}/items/bulk-delete',
		inPath: [{ name: 'id', kind: 'text', required: true }],
		fields: [
			{
				name: 'item_ids',
				kind: 'text',
				list: true,
				required: true,
				description: 'Items to delete, up to 50. Repeated IDs count once.',
			},
		],
		description:
			'Cancels many items of a post at once. A `completed` one is first deleted from its network, where the network allows it.',
	},
	{
		id: 'deletePostItem',
		tag: 'Posts',
		title: 'Delete a post item',
		method: 'DELETE',
		path: '/posts/{id}/items/{itemId}',
		inPath: [
			{ name: 'id', kind: 'text', required: true },
			{ name: 'itemId', kind: 'text', required: true },
		],
		fields: [],
		description:
			'Cancels an item so it never publishes. A `completed` item is first deleted from its network, where the network allows it.',
	},
	{
		id: 'listPostAnalytics',
		tag: 'Analytics',
		title: 'List post analytics',
		method: 'GET',
		path: '/analytics/posts',
		inPath: [],
		fields: [
			{ name: 'page', kind: 'number', description: 'Page number. Defaults to 1.' },
			{ name: 'limit', kind: 'number', description: 'Items per page. Defaults to 20.' },
			{
				name: 'from',
				kind: 'text',
				description:
					"Start, as an ISO 8601 date or time. Defaults to 30 days ago; your plan's analytics history sets how far back it goes.",
			},
			{
				name: 'to',
				kind: 'text',
				description: 'End, as an ISO 8601 date or time. Defaults to now.',
			},
			{
				name: 'connection_ids',
				kind: 'text',
				description: 'Up to 50 comma-separated connection IDs. Every account when left out.',
			},
			{
				name: 'platform',
				kind: 'text',
				values: [
					'tiktok',
					'instagram',
					'facebook',
					'threads',
					'twitter',
					'linkedin',
					'bluesky',
					'pinterest',
					'telegram',
					'mastodon',
					'discordserver',
					'dailymotion',
					'tumblr',
					'slack',
					'carmedia',
					'youtube',
				],
			},
			{ name: 'source', kind: 'text', values: ['cutpro', 'external'] },
			{
				name: 'format',
				kind: 'text',
				values: ['video', 'short', 'reel', 'image', 'carousel', 'story', 'text'],
			},
			{
				name: 'external_id',
				kind: 'text',
				description: 'Only the post with this ID on the network.',
			},
			{
				name: 'sort',
				kind: 'text',
				values: [
					'published_at',
					'views',
					'likes',
					'comments',
					'shares',
					'saves',
					'engagement_rate',
				],
			},
			{ name: 'order', kind: 'text', values: ['desc', 'asc'] },
		],
		description:
			'Lists every post of the connected accounts with its current numbers: videos, photos, carousels, stories and text posts, the ones made through Cut.Pro and the ones published on the network directly. Filter by account, network, format, origin and publish date, and sort by any metric.',
	},
	{
		id: 'getPostAnalytics',
		tag: 'Analytics',
		title: 'Get post analytics',
		method: 'GET',
		path: '/analytics/posts/{id}',
		inPath: [{ name: 'id', kind: 'text', required: true }],
		fields: [],
		description:
			"Returns one post with every number the network gives for it, a video's retention and traffic sources where available, and `growth`: its totals hour by hour in the first two days and day by day after.",
	},
	{
		id: 'refreshPostAnalytics',
		tag: 'Analytics',
		title: 'Refresh post analytics',
		method: 'POST',
		path: '/analytics/posts/{id}/refresh',
		inPath: [{ name: 'id', kind: 'text', required: true }],
		fields: [],
		description:
			"Reads the post's numbers from the network on the next run, within 5 minutes, instead of waiting for `next_collection_at`. Then read `GET /analytics/posts/{id}` once `collected_at` moves.",
	},
	{
		id: 'listAccountAnalytics',
		tag: 'Analytics',
		title: 'List account analytics',
		method: 'GET',
		path: '/analytics/accounts',
		inPath: [],
		fields: [
			{
				name: 'from',
				kind: 'text',
				description:
					"Start, as an ISO 8601 date or time. Defaults to 30 days ago; your plan's analytics history sets how far back it goes.",
			},
			{
				name: 'to',
				kind: 'text',
				description: 'End, as an ISO 8601 date or time. Defaults to now.',
			},
			{
				name: 'connection_ids',
				kind: 'text',
				description: 'Up to 50 comma-separated connection IDs. Every account when left out.',
			},
			{
				name: 'platform',
				kind: 'text',
				values: [
					'tiktok',
					'instagram',
					'facebook',
					'threads',
					'twitter',
					'linkedin',
					'bluesky',
					'pinterest',
					'telegram',
					'mastodon',
					'discordserver',
					'dailymotion',
					'tumblr',
					'slack',
					'carmedia',
					'youtube',
					'twitch',
					'kick',
				],
			},
		],
		description:
			'Lists the connected accounts, live channels included, with their audience, what they gained in the period, and what a post on each usually does.',
		items: 'accounts',
	},
	{
		id: 'getAccountAnalytics',
		tag: 'Analytics',
		title: 'Get account analytics',
		method: 'GET',
		path: '/analytics/accounts/{id}',
		inPath: [{ name: 'id', kind: 'text', required: true, description: 'Connection ID.' }],
		fields: [
			{
				name: 'from',
				kind: 'text',
				description:
					"Start, as an ISO 8601 date or time. Defaults to 30 days ago; your plan's analytics history sets how far back it goes.",
			},
			{
				name: 'to',
				kind: 'text',
				description: 'End, as an ISO 8601 date or time. Defaults to now.',
			},
			{ name: 'interval', kind: 'text', values: ['day', 'week', 'month'] },
		],
		description:
			'Returns one account with `growth`: followers, views gained and posts published per day, week or month.',
		items: 'growth',
	},
	{
		id: 'refreshAccountAnalytics',
		tag: 'Analytics',
		title: 'Refresh account analytics',
		method: 'POST',
		path: '/analytics/accounts/{id}/refresh',
		inPath: [{ name: 'id', kind: 'text', required: true, description: 'Connection ID.' }],
		fields: [],
		description:
			"Reads the account's followers and counts from the network now. Takes one refresh per account every 15 minutes. `refreshed` is `false` when the network did not answer, and the last numbers stay.",
	},
	{
		id: 'getAnalyticsSummary',
		tag: 'Analytics',
		title: 'Get analytics summary',
		method: 'GET',
		path: '/analytics/summary',
		inPath: [],
		fields: [
			{
				name: 'from',
				kind: 'text',
				description:
					"Start, as an ISO 8601 date or time. Defaults to 30 days ago; your plan's analytics history sets how far back it goes.",
			},
			{
				name: 'to',
				kind: 'text',
				description: 'End, as an ISO 8601 date or time. Defaults to now.',
			},
			{
				name: 'connection_ids',
				kind: 'text',
				description: 'Up to 50 comma-separated connection IDs. Every account when left out.',
			},
			{
				name: 'platform',
				kind: 'text',
				values: [
					'tiktok',
					'instagram',
					'facebook',
					'threads',
					'twitter',
					'linkedin',
					'bluesky',
					'pinterest',
					'telegram',
					'mastodon',
					'discordserver',
					'dailymotion',
					'tumblr',
					'slack',
					'carmedia',
					'youtube',
					'twitch',
					'kick',
				],
			},
			{ name: 'source', kind: 'text', values: ['cutpro', 'external'] },
		],
		description:
			'Sums what the accounts gained in a period next to the period of the same length before it, split by network and by day, with the posts that gained the most views. Views come from every post, including ones published before the period.',
	},
	{
		id: 'getAnalyticsBreakdown',
		tag: 'Analytics',
		title: 'Get analytics breakdown',
		method: 'GET',
		path: '/analytics/breakdown',
		inPath: [],
		fields: [
			{
				name: 'by',
				kind: 'text',
				required: true,
				values: ['weekday', 'hour', 'platform', 'format', 'duration'],
				description: 'How to group the posts. `duration` groups videos only.',
			},
			{
				name: 'from',
				kind: 'text',
				description:
					"Start, as an ISO 8601 date or time. Defaults to 30 days ago; your plan's analytics history sets how far back it goes.",
			},
			{
				name: 'to',
				kind: 'text',
				description: 'End, as an ISO 8601 date or time. Defaults to now.',
			},
			{
				name: 'connection_ids',
				kind: 'text',
				description: 'Up to 50 comma-separated connection IDs. Every account when left out.',
			},
			{
				name: 'platform',
				kind: 'text',
				values: [
					'tiktok',
					'instagram',
					'facebook',
					'threads',
					'twitter',
					'linkedin',
					'bluesky',
					'pinterest',
					'telegram',
					'mastodon',
					'discordserver',
					'dailymotion',
					'tumblr',
					'slack',
					'carmedia',
					'youtube',
					'twitch',
					'kick',
				],
			},
			{ name: 'source', kind: 'text', values: ['cutpro', 'external'] },
		],
		description:
			"Groups the posts published in a period by weekday, hour, network, format or video length, with their average views and engagement, to see what works. Weekdays and hours follow the key owner's timezone. Numbers are lifetime, so recent posts weigh less until they mature.",
		items: 'groups',
	},
	{
		id: 'createTranscriptionUpload',
		tag: 'Transcriptions',
		title: 'Start an upload',
		method: 'POST',
		path: '/transcriptions/upload',
		inPath: [],
		fields: [
			{
				name: 'file_name',
				kind: 'text',
				required: true,
				description: 'Original file name. Its extension decides whether it is audio or video.',
			},
			{ name: 'file_size', kind: 'number', required: true, description: 'File size in bytes.' },
			{
				name: 'content_type',
				kind: 'text',
				description:
					'MIME type, `audio/mpeg` or `video/mp4` by default. The PUT must send the same `Content-Type`.',
			},
		],
		description:
			"Returns a `media_id` and a URL to PUT a video or audio file to, then call `POST /transcriptions`. Files can be as large as your plan's upload limit and free storage allow.",
	},
	{
		id: 'createTranscription',
		tag: 'Transcriptions',
		title: 'Create a transcription',
		method: 'POST',
		path: '/transcriptions',
		inPath: [],
		fields: [
			{
				name: 'media_id',
				kind: 'text',
				required: true,
				description: 'Media from `POST /transcriptions/upload`, or one already in your library.',
			},
			{
				name: 'speaker_labels',
				kind: 'boolean',
				description:
					'Whether to identify who speaks on each cue, at an extra cost. On a file already transcribed without it, the audio runs again.',
			},
			{
				name: 'source_language',
				kind: 'text',
				description:
					'Spoken language, such as `pt`. Detected when left out, but set it on short clips, where detection can confuse close languages.',
			},
			{
				name: 'file_name',
				kind: 'text',
				description: 'Original file name, used as the title. Required for a file just uploaded.',
			},
			{
				name: 'file_size',
				kind: 'number',
				description: 'Size in bytes. Required for a file just uploaded.',
			},
			{
				name: 'duration',
				kind: 'number',
				description: 'Duration in seconds, used only when the file cannot be measured.',
			},
			{ name: 'content_type', kind: 'text', description: 'MIME type of the uploaded file.' },
		],
		description:
			'Transcribes an uploaded file, charged per minute of audio. Answers `202` while it runs, so poll `GET /transcriptions/{transcriptionId}` until `ready`.',
	},
	{
		id: 'listTranscriptions',
		tag: 'Transcriptions',
		title: 'List transcriptions',
		method: 'GET',
		path: '/transcriptions',
		inPath: [],
		fields: [
			{ name: 'page', kind: 'number', description: 'Page number. Defaults to 1.' },
			{ name: 'limit', kind: 'number', description: 'Items per page. Defaults to 20.' },
			{
				name: 'status',
				kind: 'text',
				values: ['processing', 'ready', 'failed', 'no_speech'],
				description: 'Only jobs in this state.',
			},
			{ name: 'language', kind: 'text', description: 'Only this spoken language, such as `pt`.' },
			{ name: 'search', kind: 'text', description: 'Text to find in the title.' },
			{
				name: 'created_after',
				kind: 'text',
				description: 'Only what was created at or after this time.',
			},
			{
				name: 'created_before',
				kind: 'text',
				description: 'Only what was created before this time.',
			},
		],
		description: "Lists the workspace's transcriptions, newest first.",
		items: 'transcriptions',
	},
	{
		id: 'importTranscription',
		tag: 'Transcriptions',
		title: 'Transcribe a link',
		method: 'POST',
		path: '/transcriptions/import',
		inPath: [],
		fields: [
			{ name: 'url', kind: 'text', required: true, description: 'Link to the video.' },
			{
				name: 'speaker_labels',
				kind: 'boolean',
				description: 'Whether to identify who speaks on each cue, at an extra cost.',
			},
			{
				name: 'source_language',
				kind: 'text',
				description: 'Spoken language, such as `pt`. Detected when left out.',
			},
		],
		description:
			'Transcribes a YouTube, TikTok, Instagram, Twitch or Kick video from its link, charged by its length. Poll the returned `id` until `ready`.',
	},
	{
		id: 'getTranscription',
		tag: 'Transcriptions',
		title: 'Get a transcription',
		method: 'GET',
		path: '/transcriptions/{transcriptionId}',
		inPath: [{ name: 'transcriptionId', kind: 'text', required: true }],
		fields: [],
		description:
			'Returns the state of a transcription. Poll it every 5 to 10 seconds while `status` is `processing`.',
	},
	{
		id: 'deleteTranscription',
		tag: 'Transcriptions',
		title: 'Delete a transcription',
		method: 'DELETE',
		path: '/transcriptions/{transcriptionId}',
		inPath: [{ name: 'transcriptionId', kind: 'text', required: true }],
		fields: [],
		description:
			'Deletes a transcription. Its media stays in the library, and transcribing it again is free.',
	},
	{
		id: 'getTranscriptionCues',
		tag: 'Transcriptions',
		title: 'Get the transcript',
		method: 'GET',
		path: '/transcriptions/{transcriptionId}/transcript',
		inPath: [{ name: 'transcriptionId', kind: 'text', required: true }],
		fields: [],
		description:
			'Returns the transcript as timed JSON cues. Answers `409 TRANSCRIPTION_NOT_READY` until the job is `ready`.',
		items: 'cues',
	},
	{
		id: 'updateTranscriptionCues',
		tag: 'Transcriptions',
		title: 'Update the transcript',
		method: 'PUT',
		path: '/transcriptions/{transcriptionId}/transcript',
		inPath: [{ name: 'transcriptionId', kind: 'text', required: true }],
		fields: [
			{
				name: 'cues',
				kind: 'json',
				required: true,
				example: '[{"text":"No way, he actually did it."}]',
				description:
					'Corrected text of every cue, in the order of `GET .../transcript`. A different count answers `409 TRANSCRIPTION_CHANGED`.',
			},
		],
		description:
			'Replaces the text of each cue to fix misheard words, keeping the timings. Both transcript formats return the corrected text from then on.',
	},
	{
		id: 'downloadTranscription',
		tag: 'Transcriptions',
		title: 'Download a transcription file',
		method: 'GET',
		path: '/transcriptions/{transcriptionId}/download',
		inPath: [{ name: 'transcriptionId', kind: 'text', required: true }],
		fields: [
			{ name: 'format', kind: 'text', values: ['srt', 'vtt', 'txt'] },
			{
				name: 'speakers',
				kind: 'boolean',
				description:
					'Whether to write speaker names, when `speaker_labels` was on. Defaults to `true`.',
			},
		],
		description:
			'Returns the transcript as a subtitle file, not JSON. Answers `409 TRANSCRIPTION_NOT_READY` until the job is `ready`.',
	},
	{
		id: 'deleteTranscriptions',
		tag: 'Transcriptions',
		title: 'Delete transcriptions',
		method: 'POST',
		path: '/transcriptions/bulk-delete',
		inPath: [],
		fields: [
			{
				name: 'transcription_ids',
				kind: 'text',
				list: true,
				required: true,
				description: 'Transcriptions to delete, up to 1000. Repeated IDs count once.',
			},
		],
		description:
			'Deletes many transcriptions at once. Their media stays in the library, and transcribing it again is free.',
	},
	{
		id: 'getPersonaCatalog',
		tag: 'Personas',
		title: 'Get the catalog',
		method: 'GET',
		path: '/personas/catalog',
		inPath: [],
		fields: [],
		description:
			'Returns every trait option, the defaults, the prices and the source video limits. Prices can change, so read them here instead of hardcoding them.',
	},
	{
		id: 'listPersonaPresets',
		tag: 'Personas',
		title: 'List presets',
		method: 'GET',
		path: '/personas/presets',
		inPath: [],
		fields: [
			{
				name: 'category',
				kind: 'text',
				values: ['weird', 'cartoon', 'creator', 'influencers'],
				description: 'Only this group.',
			},
			{
				name: 'favorite',
				kind: 'boolean',
				description: 'Only the ones you starred (`true`) or did not (`false`).',
			},
			{ name: 'search', kind: 'text', description: 'Text to find in the name.' },
		],
		description:
			'Lists ready-made characters whose photo already exists. Using one makes a persona for free.',
		items: 'presets',
	},
	{
		id: 'createPersonaFromPreset',
		tag: 'Personas',
		title: 'Use a preset',
		method: 'POST',
		path: '/personas/presets/{presetId}/use',
		inPath: [
			{
				name: 'presetId',
				kind: 'text',
				required: true,
				description: 'Character id, from `GET /personas/presets`',
			},
		],
		fields: [{ name: 'name', kind: 'text', description: 'Name to save the persona with.' }],
		description:
			'Creates a persona from a ready-made character, for free and instantly. With `name` it is saved and ready for videos, otherwise it is a `draft` to save later.',
	},
	{
		id: 'favoritePersonaPreset',
		tag: 'Personas',
		title: 'Favorite a preset',
		method: 'PUT',
		path: '/personas/presets/{presetId}/favorite',
		inPath: [{ name: 'presetId', kind: 'text', required: true }],
		fields: [{ name: 'favorite', kind: 'boolean', required: true }],
		description:
			"Stars a ready-made character for the key's user, or removes the star with `favorite: false`.",
	},
	{
		id: 'listPersonas',
		tag: 'Personas',
		title: 'List personas',
		method: 'GET',
		path: '/personas',
		inPath: [],
		fields: [
			{ name: 'page', kind: 'number', description: 'Page number. Defaults to 1.' },
			{ name: 'limit', kind: 'number', description: 'Items per page. Defaults to 20.' },
			{
				name: 'status',
				kind: 'text',
				values: ['draft', 'ready'],
				description: 'Only drafts or only saved personas.',
			},
			{ name: 'search', kind: 'text', description: 'Text to find in the name.' },
		],
		description: "Lists the workspace's personas, newest first, drafts included.",
		items: 'personas',
	},
	{
		id: 'createPersona',
		tag: 'Personas',
		title: 'Create a persona',
		method: 'POST',
		path: '/personas',
		inPath: [],
		fields: [
			{
				name: 'chips',
				kind: 'json',
				required: true,
				example:
					'{"vibe":"natural","gender":"female","age":"18_24","origin":"latin","skin":"very_light","eyes":"brown","hair_style":"buzz","hair_color":"black","facial_hair":"photo","face":"none","body":"photo","outfit":"photo","accessory":"photo","mark":"none"}',
				description:
					'One option per trait group. `GET /personas/catalog` lists every option and the defaults.',
			},
			{
				name: 'face_ids',
				kind: 'text',
				list: true,
				description: 'Ids from `POST /personas/faces`, uploaded in the last 24 hours.',
			},
		],
		description:
			'Creates a draft persona and starts generating its portrait and full-body photo, charged now even during free usage. Poll `GET /personas/{id}` every 5 seconds until `image_status` is `ready`.',
	},
	{
		id: 'uploadPersonaFace',
		tag: 'Personas',
		title: 'Upload a reference photo',
		method: 'POST',
		path: '/personas/faces',
		inPath: [],
		fields: [
			{ name: 'photo', kind: 'file', required: true, description: 'The image file.' },
			{
				name: 'own_face_adult',
				kind: 'text',
				required: true,
				values: ['true'],
				description: 'Confirms the photo shows the user themself, and that they are 18 or older.',
			},
		],
		description:
			"Uploads a photo of the user's own face as `multipart/form-data`, to make a persona that looks like them. Pass the returned `id` in `face_ids` of `POST /personas` within 24 hours.",
	},
	{
		id: 'quotePersonaSwap',
		tag: 'Personas',
		title: 'Quote a swap video',
		method: 'GET',
		path: '/personas/swap/quote',
		inPath: [],
		fields: [
			{
				name: 'media_id',
				kind: 'text',
				required: true,
				description:
					'The `media_id` from `POST /personas/sources/upload`, or any video already in the library.',
			},
			{
				name: 'quality',
				kind: 'text',
				values: ['economy', 'standard', 'high'],
				description:
					"Video quality. `economy` is the cheapest, upscaled to 1080p. `high` keeps the face closest to the persona's photos and takes longer videos, so prefer it for personas made from face photos.",
			},
			{
				name: 'replace',
				kind: 'text',
				values: ['head', 'person', 'none'],
				description:
					'What of the person is replaced. `head` keeps the body and outfit, `person` replaces all of it, and `none` only applies the `style`, which it requires.',
			},
			{
				name: 'style',
				kind: 'text',
				values: [
					'cel',
					'felt',
					'yarn',
					'sketch',
					'toy',
					'grotesque',
					'painterly',
					'graphic',
					'gouache',
					'sculptural',
					'lowpoly',
					'toon',
					'cinematic',
					'flat',
					'neon',
					'editorial',
					'comic',
					'pixel',
					'plush',
					'embroidery',
					'mosaic',
					'stainedglass',
					'chalk',
					'silent',
					'thermal',
					'hologram',
				],
				description:
					'Look to redraw the whole video in, keeping its camera and motion, such as `cel` (2D animation) or `silent` (1920s film). It replaces the whole person unless `replace` is `none`, and is not available at `quality: high` past `video_mid_max_seconds`.',
			},
		],
		description:
			'Returns the price of putting a persona in a library video, for free. Send the same `credits`, `quality` and `style` to `POST /personas/{id}/videos`.',
	},
	{
		id: 'createPersonaSourceUpload',
		tag: 'Personas',
		title: 'Upload a source video',
		method: 'POST',
		path: '/personas/sources/upload',
		inPath: [],
		fields: [
			{
				name: 'file_name',
				kind: 'text',
				required: true,
				description: 'Original file name; its extension must be `.mp4` or `.mov`.',
			},
			{
				name: 'file_size',
				kind: 'number',
				required: true,
				description: 'Size of the file in bytes.',
			},
			{
				name: 'content_type',
				kind: 'text',
				description: 'MIME type, `video/mp4` or `video/quicktime`. Must match the bytes you PUT.',
			},
		],
		description:
			'Returns a `media_id` and a URL to PUT an MP4 or MOV to, then call `POST /personas/sources/upload/complete`. A video already in the library needs no upload.',
	},
	{
		id: 'completePersonaSourceUpload',
		tag: 'Personas',
		title: 'Complete a source upload',
		method: 'POST',
		path: '/personas/sources/upload/complete',
		inPath: [],
		fields: [
			{
				name: 'media_id',
				kind: 'text',
				required: true,
				description: 'The `media_id` from `POST /personas/sources/upload`.',
			},
			{
				name: 'file_name',
				kind: 'text',
				required: true,
				description: 'Original file name, used as the library title.',
			},
		],
		description:
			'Registers the uploaded video in the library. Call it after the PUT returns `200`.',
	},
	{
		id: 'getPersona',
		tag: 'Personas',
		title: 'Get a persona',
		method: 'GET',
		path: '/personas/{id}',
		inPath: [{ name: 'id', kind: 'text', required: true }],
		fields: [],
		description:
			'Returns the persona with its photo. Poll it every 5 seconds while `image_status` is `generating`.',
		items: 'versions',
	},
	{
		id: 'deletePersona',
		tag: 'Personas',
		title: 'Delete a persona',
		method: 'DELETE',
		path: '/personas/{id}',
		inPath: [{ name: 'id', kind: 'text', required: true }],
		fields: [],
		description:
			'Deletes a persona and its videos. Edits made from its videos stay in the workspace.',
	},
	{
		id: 'regeneratePersona',
		tag: 'Personas',
		title: 'Regenerate a persona',
		method: 'POST',
		path: '/personas/{id}/regenerate',
		inPath: [{ name: 'id', kind: 'text', required: true }],
		fields: [
			{
				name: 'chips',
				kind: 'json',
				example:
					'{"vibe":"natural","gender":"female","age":"18_24","origin":"latin","skin":"very_light","eyes":"brown","hair_style":"buzz","hair_color":"black","facial_hair":"photo","face":"none","body":"photo","outfit":"photo","accessory":"photo","mark":"none"}',
				description:
					'One option per trait group. `GET /personas/catalog` lists every option and the defaults.',
			},
			{
				name: 'note',
				kind: 'text',
				description: 'One-line change applied over the current photo.',
			},
		],
		description:
			'Generates the photo again as a new version, charged like a new photo. Send new `chips` to change traits, or a `note` such as "make the jacket red" to edit the current photo.',
	},
	{
		id: 'restorePersonaVersion',
		tag: 'Personas',
		title: 'Restore a persona version',
		method: 'POST',
		path: '/personas/{id}/versions/{versionId}/restore',
		inPath: [
			{ name: 'id', kind: 'text', required: true },
			{ name: 'versionId', kind: 'text', required: true },
		],
		fields: [],
		description:
			'Makes an earlier photo from `versions` current again, with its traits, for free. Videos already made keep their photo.',
	},
	{
		id: 'ratePersonaVersion',
		tag: 'Personas',
		title: 'Rate a persona photo',
		method: 'POST',
		path: '/personas/{id}/versions/{versionId}/feedback',
		inPath: [
			{ name: 'id', kind: 'text', required: true },
			{ name: 'versionId', kind: 'text', required: true },
		],
		fields: [
			{ name: 'vote', kind: 'text', required: true, values: ['up', 'down'] },
			{
				name: 'reason',
				kind: 'text',
				values: ['not_realistic', 'wrong_traits', 'not_like_me', 'defects', 'other'],
				description:
					'Why the photo was disliked. `wrong_traits` means not what was asked, `not_like_me` that it does not look like the reference photos.',
			},
		],
		description: 'Rates a photo from `versions` up or down, or clears the rating with `null`.',
	},
	{
		id: 'ratePersonaVideo',
		tag: 'Personas',
		title: 'Rate a persona video',
		method: 'POST',
		path: '/personas/{id}/videos/{videoId}/feedback',
		inPath: [
			{ name: 'id', kind: 'text', required: true },
			{ name: 'videoId', kind: 'text', required: true },
		],
		fields: [
			{ name: 'vote', kind: 'text', required: true, values: ['up', 'down'] },
			{
				name: 'reason',
				kind: 'text',
				values: [
					'different_person',
					'scene_changed',
					'defects',
					'bad_motion',
					'product_wrong',
					'speech_wrong',
					'other',
				],
				description:
					'Why the video was disliked. `different_person` means it does not look like the persona, `speech_wrong` that a word, name or number was said wrong.',
			},
		],
		description:
			'Rates a persona video up or down, or clears the rating with `null`. A `down` also cancels its scheduled posts.',
	},
	{
		id: 'savePersona',
		tag: 'Personas',
		title: 'Save a persona',
		method: 'POST',
		path: '/personas/{id}/save',
		inPath: [{ name: 'id', kind: 'text', required: true }],
		fields: [{ name: 'name', kind: 'text', required: true }],
		description:
			'Names the persona and approves its photo, so it can be used in videos. On a saved persona it only renames it.',
	},
	{
		id: 'deletePersonas',
		tag: 'Personas',
		title: 'Delete personas',
		method: 'POST',
		path: '/personas/bulk-delete',
		inPath: [],
		fields: [
			{
				name: 'persona_ids',
				kind: 'text',
				list: true,
				required: true,
				description: 'Personas to delete, up to 100. Repeated IDs count once.',
			},
		],
		description:
			'Deletes many personas and their videos at once. Edits made from their videos stay in the workspace.',
	},
	{
		id: 'createPersonaVideo',
		tag: 'Personas',
		title: 'Create a persona video',
		method: 'POST',
		path: '/personas/{id}/videos',
		inPath: [{ name: 'id', kind: 'text', required: true }],
		fields: [
			{
				name: 'type',
				kind: 'text',
				required: true,
				values: ['swap'],
				description: 'The kind of video to make; only `swap` is made here.',
			},
			{
				name: 'media_id',
				kind: 'text',
				required: true,
				description: 'Library video whose person is replaced.',
			},
			{
				name: 'credits',
				kind: 'number',
				required: true,
				description:
					'The price returned by `GET /personas/swap/quote` for this `media_id` and `quality`.',
			},
			{
				name: 'quality',
				kind: 'text',
				values: ['economy', 'standard', 'high'],
				description:
					"Video quality. `economy` is the cheapest, upscaled to 1080p. `high` keeps the face closest to the persona's photos and takes longer videos, so prefer it for personas made from face photos.",
			},
			{
				name: 'replace',
				kind: 'text',
				values: ['head', 'person', 'none'],
				description:
					'What of the person is replaced. `head` keeps the body and outfit, `person` replaces all of it, and `none` only applies the `style`, which it requires.',
			},
			{
				name: 'style',
				kind: 'text',
				values: [
					'cel',
					'felt',
					'yarn',
					'sketch',
					'toy',
					'grotesque',
					'painterly',
					'graphic',
					'gouache',
					'sculptural',
					'lowpoly',
					'toon',
					'cinematic',
					'flat',
					'neon',
					'editorial',
					'comic',
					'pixel',
					'plush',
					'embroidery',
					'mosaic',
					'stainedglass',
					'chalk',
					'silent',
					'thermal',
					'hologram',
				],
				description:
					'Look to redraw the whole video in, keeping its camera and motion, such as `cel` (2D animation) or `silent` (1920s film). It replaces the whole person unless `replace` is `none`, and is not available at `quality: high` past `video_mid_max_seconds`.',
			},
			{
				name: 'version_id',
				kind: 'text',
				description: 'A persona version id from `versions`. Defaults to the current version.',
			},
			{
				name: 'target',
				kind: 'json',
				example: '{"seconds":5,"x":0.5,"y":0.4}',
				description:
					'Who becomes the persona: a person seen in the video, or whoever is filming. Defaults to the main person. Not available on `high` sources past `video_mid_max_seconds`.',
			},
		],
		description:
			'Puts a saved persona in a library video in place of its person, keeping the scene, camera, motion and sound. Poll the returned video every 10 seconds until `ready`.',
	},
	{
		id: 'listPersonaVideos',
		tag: 'Personas',
		title: 'List persona videos',
		method: 'GET',
		path: '/personas/{id}/videos',
		inPath: [{ name: 'id', kind: 'text', required: true }],
		fields: [
			{ name: 'page', kind: 'number', description: 'Page number. Defaults to 1.' },
			{ name: 'limit', kind: 'number', description: 'Items per page. Defaults to 20.' },
			{
				name: 'version_id',
				kind: 'text',
				description: 'Only the videos made from this persona version.',
			},
			{
				name: 'status',
				kind: 'text',
				values: ['processing', 'ready', 'failed'],
				description: 'Only videos in this state.',
			},
		],
		description: 'Lists the videos made with this persona, newest first.',
		items: 'videos',
	},
	{
		id: 'getPersonaVideo',
		tag: 'Personas',
		title: 'Get a persona video',
		method: 'GET',
		path: '/personas/{id}/videos/{videoId}',
		inPath: [
			{ name: 'id', kind: 'text', required: true },
			{ name: 'videoId', kind: 'text', required: true },
		],
		fields: [],
		description:
			'Returns a persona video. Poll it every 10 seconds while `status` is `processing`.',
	},
	{
		id: 'deletePersonaVideo',
		tag: 'Personas',
		title: 'Delete a persona video',
		method: 'DELETE',
		path: '/personas/{id}/videos/{videoId}',
		inPath: [
			{ name: 'id', kind: 'text', required: true },
			{ name: 'videoId', kind: 'text', required: true },
		],
		fields: [],
		description: 'Deletes a finished video of the persona. One still `processing` answers `404`.',
	},
	{
		id: 'deletePersonaVideos',
		tag: 'Personas',
		title: 'Delete persona videos',
		method: 'POST',
		path: '/personas/{id}/videos/bulk-delete',
		inPath: [{ name: 'id', kind: 'text', required: true }],
		fields: [
			{
				name: 'video_ids',
				kind: 'text',
				list: true,
				required: true,
				description: 'Videos to delete, up to 100. Repeated IDs count once.',
			},
		],
		description:
			'Deletes many finished videos of the persona at once. One still `processing` comes back in `failed`.',
	},
	{
		id: 'readPersonaShotProduct',
		tag: 'Personas',
		title: 'Read a product page',
		method: 'POST',
		path: '/personas/{id}/shots/product',
		inPath: [{ name: 'id', kind: 'text', required: true }],
		fields: [
			{ name: 'url', kind: 'text', required: true, description: 'Link to the product page.' },
		],
		description:
			'Reads a product page for free and returns its name, price and brand, plus up to 3 photos for `POST /personas/{id}/shots`. Limited to 5 calls per minute.',
	},
	{
		id: 'uploadPersonaShotPhoto',
		tag: 'Personas',
		title: 'Upload a product photo',
		method: 'POST',
		path: '/personas/{id}/shots/photos',
		inPath: [{ name: 'id', kind: 'text', required: true }],
		fields: [
			{ name: 'photo', kind: 'file', required: true, description: 'The image file.' },
			{
				name: 'rights_confirmed',
				kind: 'text',
				required: true,
				values: ['true'],
				description: 'Confirms the user may use the product and this photo.',
			},
		],
		description:
			'Uploads a product photo as `multipart/form-data`, JPEG, PNG, WebP or HEIC up to 10 MB. Pass the returned `id` in `product.photo_ids` of `POST /personas/{id}/shots` within 24 hours.',
	},
	{
		id: 'createPersonaShot',
		tag: 'Personas',
		title: 'Create a persona photo',
		method: 'POST',
		path: '/personas/{id}/shots',
		inPath: [{ name: 'id', kind: 'text', required: true }],
		fields: [
			{
				name: 'template',
				kind: 'text',
				values: [
					'mirror',
					'kitchen',
					'bathroom',
					'sofa',
					'cafe',
					'gym',
					'street',
					'closeup',
					'story',
					'bedroom',
				],
				description:
					'Ready scene to place the persona in, such as `mirror` (mirror selfie) or `closeup` (selfie with the product near the face). Picked at random when neither this nor `scene` is sent.',
			},
			{
				name: 'scene',
				kind: 'text',
				description:
					'Where the persona is and what they do, in any language. Replaces `template`. A scene that needs both hands on the product answers `SCENE_ACTION_UNSUPPORTED` before any charge.',
			},
			{
				name: 'aspect_ratio',
				kind: 'text',
				required: true,
				values: ['9:16', '4:5', '1:1', '16:9'],
			},
			{
				name: 'credits',
				kind: 'number',
				required: true,
				description: 'The price from `GET /personas/catalog`.',
			},
			{
				name: 'version_id',
				kind: 'text',
				description: 'A persona version id from `versions`. Defaults to the current version.',
			},
			{
				name: 'style',
				kind: 'text',
				values: [
					'cel',
					'felt',
					'yarn',
					'sketch',
					'toy',
					'grotesque',
					'painterly',
					'graphic',
					'gouache',
					'sculptural',
					'lowpoly',
					'toon',
					'cinematic',
					'flat',
					'neon',
					'editorial',
					'comic',
					'pixel',
					'plush',
					'embroidery',
					'mosaic',
					'stainedglass',
					'chalk',
					'silent',
					'thermal',
					'hologram',
				],
				description:
					'Look to redraw the whole video in, keeping its camera and motion, such as `cel` (2D animation) or `silent` (1920s film). It replaces the whole person unless `replace` is `none`, and is not available at `quality: high` past `video_mid_max_seconds`.',
			},
			{
				name: 'product',
				kind: 'json',
				example: '{"name":"Glow Serum","photo_ids":["132845355000954880"]}',
			},
		],
		description:
			'Places a saved persona in a ready `template` or a `scene` you write, optionally holding a product. Poll the returned photo every 5 seconds until `ready`.',
	},
	{
		id: 'listPersonaShots',
		tag: 'Personas',
		title: 'List persona photos',
		method: 'GET',
		path: '/personas/{id}/shots',
		inPath: [{ name: 'id', kind: 'text', required: true }],
		fields: [
			{ name: 'page', kind: 'number', description: 'Page number. Defaults to 1.' },
			{ name: 'limit', kind: 'number', description: 'Items per page. Defaults to 20.' },
			{
				name: 'status',
				kind: 'text',
				values: ['processing', 'ready', 'failed'],
				description: 'Only photos in this state.',
			},
		],
		description: 'Lists the photos made with this persona, newest first.',
		items: 'shots',
	},
	{
		id: 'getPersonaShot',
		tag: 'Personas',
		title: 'Get a persona photo',
		method: 'GET',
		path: '/personas/{id}/shots/{shotId}',
		inPath: [
			{ name: 'id', kind: 'text', required: true },
			{ name: 'shotId', kind: 'text', required: true },
		],
		fields: [],
		description: 'Returns a persona photo. Poll it every 5 seconds while `status` is `processing`.',
	},
	{
		id: 'listModels',
		tag: 'Models',
		title: 'List models',
		method: 'GET',
		path: '/models',
		inPath: [],
		fields: [
			{
				name: 'kind',
				kind: 'text',
				values: [
					'image',
					'video',
					'speech',
					'music',
					'audio',
					'avatar',
					'model3d',
					'tool',
					'videoedit',
					'story',
					'text',
					'embedding',
				],
			},
			{ name: 'endpoint', kind: 'text', values: ['generations', 'chat_completions', 'embeddings'] },
			{ name: 'q', kind: 'text', description: 'Part of the ID or the name.' },
			{ name: 'id', kind: 'text', description: "A model's `id`." },
		],
		description:
			'Lists every model you can call, of every kind, with its inputs and price in credits. Prices change, so read them here instead of hardcoding them.',
	},
	{
		id: 'listFeaturedModels',
		tag: 'Models',
		title: 'List featured models',
		method: 'GET',
		path: '/models/featured',
		inPath: [],
		fields: [
			{
				name: 'kind',
				kind: 'text',
				values: [
					'image',
					'video',
					'speech',
					'music',
					'audio',
					'avatar',
					'model3d',
					'tool',
					'videoedit',
					'story',
					'text',
					'embedding',
				],
			},
			{ name: 'endpoint', kind: 'text', values: ['generations', 'chat_completions', 'embeddings'] },
			{ name: 'q', kind: 'text', description: 'Part of the ID or the name.' },
			{ name: 'id', kind: 'text', description: "A model's `id`." },
		],
		description: 'Lists a few strong models per kind, to offer when the user names none.',
	},
	{
		id: 'getGenerationWebhookSecret',
		tag: 'Generations',
		title: 'Get the webhook secret',
		method: 'GET',
		path: '/generations/webhook-secret',
		inPath: [],
		fields: [],
		description:
			"Returns the secret that signs this key's generation webhooks. Compare the HMAC-SHA256 of `<t>.<raw body>` with `v1` of the `CutPro-Signature` header, and refuse a `t` older than 5 minutes.",
	},
	{
		id: 'uploadGenerationImage',
		tag: 'Generations',
		title: 'Upload an image',
		method: 'POST',
		path: '/generations/images',
		inPath: [],
		fields: [{ name: 'image', kind: 'file', required: true, description: 'Image file.' }],
		description:
			'Uploads an image as `multipart/form-data` to the library. Pass the returned `id` in `image_ids` of `POST /generations`.',
	},
	{
		id: 'deleteGenerationImage',
		tag: 'Generations',
		title: 'Delete an uploaded image',
		method: 'DELETE',
		path: '/generations/images/{id}',
		inPath: [{ name: 'id', kind: 'text', required: true }],
		fields: [
			{
				name: 'force',
				kind: 'boolean',
				description:
					'Delete it even when an edit uses it: the file is taken out of those edits. A file a scheduled post still uses is never deleted.',
			},
		],
		description:
			'Deletes an image uploaded by `POST /generations/images` and frees its storage. Generations already made from it keep their result.',
	},
	{
		id: 'listGenerationMedia',
		tag: 'Generations',
		title: 'List media',
		method: 'GET',
		path: '/generations/media',
		inPath: [],
		fields: [
			{ name: 'page', kind: 'number', description: 'Page number. Defaults to 1.' },
			{ name: 'limit', kind: 'number', description: 'Items per page. Defaults to 20.' },
			{
				name: 'kind',
				kind: 'text',
				values: ['image', 'video', 'audio'],
				description: 'Only this kind of file.',
			},
			{ name: 'search', kind: 'text', description: 'Text to find in the file name.' },
			{
				name: 'sort',
				kind: 'text',
				values: ['recent', 'oldest', 'largest', 'smallest', 'name'],
				description: 'Sort order. Defaults to `recent`.',
			},
		],
		description:
			"Lists the images, videos and sounds in the workspace's library, newest first. Each `id` goes in `image_ids`, `audio_ids` or `video_id` of `POST /generations`.",
		items: 'media',
	},
	{
		id: 'uploadGenerationMedia',
		tag: 'Generations',
		title: 'Upload media',
		method: 'POST',
		path: '/generations/media',
		inPath: [],
		fields: [
			{ name: 'file', kind: 'file', description: 'File to upload, as `multipart/form-data`.' },
			{ name: 'url', kind: 'text', description: 'Public link to an image or sound, sent as JSON.' },
		],
		description:
			'Saves an image, video or sound to the library, as a `file` up to 100 MB or a public `url`. Pass the returned `id` to `POST /generations`.',
	},
	{
		id: 'deleteGenerationMediaFiles',
		tag: 'Generations',
		title: 'Delete media files',
		method: 'POST',
		path: '/generations/media/bulk-delete',
		inPath: [],
		fields: [
			{
				name: 'media_ids',
				kind: 'text',
				list: true,
				required: true,
				description: 'Files to delete, up to 100. Repeated IDs count once.',
			},
			{
				name: 'force',
				kind: 'boolean',
				description:
					'Delete it even when an edit uses it: the file is taken out of those edits. A file a scheduled post still uses is never deleted.',
			},
		],
		description:
			'Deletes many library files at once, images of `POST /generations/images` included, and frees their storage.',
	},
	{
		id: 'deleteGenerationMedia',
		tag: 'Generations',
		title: 'Delete media',
		method: 'DELETE',
		path: '/generations/media/{id}',
		inPath: [{ name: 'id', kind: 'text', required: true }],
		fields: [
			{
				name: 'force',
				kind: 'boolean',
				description:
					'Delete it even when an edit uses it: the file is taken out of those edits. A file a scheduled post still uses is never deleted.',
			},
		],
		description:
			'Deletes a file of the library and frees its storage. Generations already made from it keep their result.',
	},
	{
		id: 'quoteGeneration',
		tag: 'Generations',
		title: 'Quote a generation',
		method: 'POST',
		path: '/generations/quote',
		inPath: [],
		fields: [
			{
				name: 'kind',
				kind: 'text',
				values: ['image', 'video', 'speech'],
				description: 'What to make, when `model` is `auto` or left out.',
			},
			{
				name: 'model',
				kind: 'text',
				description:
					'Model `id` from `GET /models`, or `auto` (default) to let CutPro pick the best image or video model for the request and `preset`. The quote returns the model it picked.',
			},
			{
				name: 'preset',
				kind: 'text',
				values: ['fast', 'balanced', 'best'],
				description:
					'How `auto` trades quality for price. `best` picks the top rated model at its sharpest resolution, `balanced` (default) the cheapest within 10 points of it, `fast` the quickest within 25. With a model ID it only picks the resolution.',
			},
			{
				name: 'mode',
				kind: 'text',
				values: ['text', 'image', 'frames', 'references', 'edit', 'control'],
				description:
					'How the inputs are used. A voice takes `text` only. - `text`: from the prompt alone. - `image`: animates one image as the first frame (video). - `frames`: goes from a first to a last image (video). - `references`: borrows a person, product, style, voice or sound from the inputs, or edits the images. - `edit`: redraws a video, swaps a person or object in it, or upscales it (video). - `control`: moves one image with the motion of a video (video). Left out, it follows the inputs: a `video_id` means `control` or `edit`, one image on a video means `image`, two `frames`, more `references`, and none `text`.',
			},
			{
				name: 'resolution',
				kind: 'text',
				description:
					"One of the model's `resolutions`. Defaults to 720p, or the sharpest with `preset: best`.",
			},
			{
				name: 'prompt',
				kind: 'text',
				description:
					'What to make, in any language, or the text a voice reads. Required except by tools that only edit a file.',
			},
			{
				name: 'options',
				kind: 'json',
				example: '{"negative_prompt":"blurry, low quality","guidance":7}',
				description:
					"The model's own fields from its `parameters` in `GET /models`, such as `lyrics` or `polycount`. `reference_audio` takes a library sound ID. A name no model takes answers `OPTION_UNKNOWN`.",
			},
			{
				name: 'seconds',
				kind: 'number',
				description:
					"Length of a video in seconds. Defaults to the one written in `prompt`, or 5. The model's nearest length is used.",
			},
			{
				name: 'aspect_ratio',
				kind: 'text',
				values: ['21:9', '16:9', '3:2', '4:3', '5:4', '1:1', '4:5', '3:4', '2:3', '9:16'],
				description:
					"Shape of the result. Defaults to the one written in `prompt`, or `9:16`. The model's nearest shape is used.",
			},
			{
				name: 'audio',
				kind: 'boolean',
				description:
					'Set `false` to drop the sound, usually for less, on models with `audio: optional`.',
			},
			{
				name: 'voice',
				kind: 'text',
				description: "Voice to read in, from the model's `voices`. Required for a voice.",
			},
			{
				name: 'image_ids',
				kind: 'text',
				list: true,
				description:
					"Images to use: one for `image` and `control`, a first and last for `frames`, up to the model's `max_images` for `references` and `edit`.",
			},
			{
				name: 'image_urls',
				kind: 'text',
				list: true,
				description: 'Public image URLs, used after `image_ids` and saved to the library.',
			},
			{
				name: 'audio_ids',
				kind: 'text',
				list: true,
				description:
					"Sounds a `references` video borrows a voice or a beat from, up to the model's `max_audios`.",
			},
			{
				name: 'audio_urls',
				kind: 'text',
				list: true,
				description: 'Public sound URLs, used like `audio_ids`.',
			},
			{
				name: 'video_id',
				kind: 'text',
				description:
					"Video an `edit` redraws or a `control` takes the motion of, up to the model's `max_video_seconds`. The result is as long as it, and priced by its seconds.",
			},
			{
				name: 'orientation',
				kind: 'text',
				values: ['image', 'video'],
				description:
					'On `control`, whether the subject faces as in the `image` (default) or the `video`.',
			},
			{
				name: 'seed',
				kind: 'number',
				description: 'Seed for a repeatable result. Random when left out.',
			},
		],
		description:
			'Returns the exact price of a `POST /generations` request, with the model, mode and resolution it resolves to. It is free. Send the total as `credits` when you create the generation.',
	},
	{
		id: 'createGeneration',
		tag: 'Generations',
		title: 'Create a generation',
		method: 'POST',
		path: '/generations',
		inQuery: ['wait'],
		inPath: [],
		fields: [
			{
				name: 'wait',
				kind: 'number',
				description: 'Seconds to hold the answer while it is `processing`.',
			},
			{
				name: 'idempotency_key',
				kind: 'text',
				description:
					'Any unique string, such as a UUID. The same key within 24 hours returns the first result instead of charging again.',
			},
			{
				name: 'kind',
				kind: 'text',
				values: ['image', 'video', 'speech'],
				description: 'What to make, when `model` is `auto` or left out.',
			},
			{
				name: 'model',
				kind: 'text',
				description:
					'Model `id` from `GET /models`, or `auto` (default) to let CutPro pick the best image or video model for the request and `preset`. The quote returns the model it picked.',
			},
			{
				name: 'preset',
				kind: 'text',
				values: ['fast', 'balanced', 'best'],
				description:
					'How `auto` trades quality for price. `best` picks the top rated model at its sharpest resolution, `balanced` (default) the cheapest within 10 points of it, `fast` the quickest within 25. With a model ID it only picks the resolution.',
			},
			{
				name: 'mode',
				kind: 'text',
				values: ['text', 'image', 'frames', 'references', 'edit', 'control'],
				description:
					'How the inputs are used. A voice takes `text` only. - `text`: from the prompt alone. - `image`: animates one image as the first frame (video). - `frames`: goes from a first to a last image (video). - `references`: borrows a person, product, style, voice or sound from the inputs, or edits the images. - `edit`: redraws a video, swaps a person or object in it, or upscales it (video). - `control`: moves one image with the motion of a video (video). Left out, it follows the inputs: a `video_id` means `control` or `edit`, one image on a video means `image`, two `frames`, more `references`, and none `text`.',
			},
			{
				name: 'resolution',
				kind: 'text',
				description:
					"One of the model's `resolutions`. Defaults to 720p, or the sharpest with `preset: best`.",
			},
			{
				name: 'prompt',
				kind: 'text',
				description:
					'What to make, in any language, or the text a voice reads. Required except by tools that only edit a file.',
			},
			{
				name: 'options',
				kind: 'json',
				example: '{"negative_prompt":"blurry, low quality","guidance":7}',
				description:
					"The model's own fields from its `parameters` in `GET /models`, such as `lyrics` or `polycount`. `reference_audio` takes a library sound ID. A name no model takes answers `OPTION_UNKNOWN`.",
			},
			{
				name: 'seconds',
				kind: 'number',
				description:
					"Length of a video in seconds. Defaults to the one written in `prompt`, or 5. The model's nearest length is used.",
			},
			{
				name: 'aspect_ratio',
				kind: 'text',
				values: ['21:9', '16:9', '3:2', '4:3', '5:4', '1:1', '4:5', '3:4', '2:3', '9:16'],
				description:
					"Shape of the result. Defaults to the one written in `prompt`, or `9:16`. The model's nearest shape is used.",
			},
			{
				name: 'audio',
				kind: 'boolean',
				description:
					'Set `false` to drop the sound, usually for less, on models with `audio: optional`.',
			},
			{
				name: 'voice',
				kind: 'text',
				description: "Voice to read in, from the model's `voices`. Required for a voice.",
			},
			{
				name: 'image_ids',
				kind: 'text',
				list: true,
				description:
					"Images to use: one for `image` and `control`, a first and last for `frames`, up to the model's `max_images` for `references` and `edit`.",
			},
			{
				name: 'image_urls',
				kind: 'text',
				list: true,
				description: 'Public image URLs, used after `image_ids` and saved to the library.',
			},
			{
				name: 'audio_ids',
				kind: 'text',
				list: true,
				description:
					"Sounds a `references` video borrows a voice or a beat from, up to the model's `max_audios`.",
			},
			{
				name: 'audio_urls',
				kind: 'text',
				list: true,
				description: 'Public sound URLs, used like `audio_ids`.',
			},
			{
				name: 'video_id',
				kind: 'text',
				description:
					"Video an `edit` redraws or a `control` takes the motion of, up to the model's `max_video_seconds`. The result is as long as it, and priced by its seconds.",
			},
			{
				name: 'orientation',
				kind: 'text',
				values: ['image', 'video'],
				description:
					'On `control`, whether the subject faces as in the `image` (default) or the `video`.',
			},
			{
				name: 'seed',
				kind: 'number',
				description: 'Seed for a repeatable result. Random when left out.',
			},
			{
				name: 'credits',
				kind: 'number',
				required: true,
				description: 'Total price the user agreed to, from `POST /generations/quote`.',
			},
			{
				name: 'webhook_url',
				kind: 'text',
				description:
					'Public `https` URL that receives `{ type, created_at, data }` once the generation is `ready` or `failed`, signed in the `CutPro-Signature` header. `type` is `generation.ready` or `generation.failed`, and `data` is the generation. Answer `2xx` within 10 seconds, or it is retried after 1 and 10 minutes with the same `CutPro-Event-Id`.',
			},
		],
		description:
			'Makes an image, video, voice, music, sound or 3D model with a model from `GET /models`, and charges its credits at once. A generation that fails is refunded.',
	},
	{
		id: 'listGenerations',
		tag: 'Generations',
		title: 'List generations',
		method: 'GET',
		path: '/generations',
		inPath: [],
		fields: [
			{ name: 'kind', kind: 'text', values: ['image', 'video', 'speech'] },
			{ name: 'status', kind: 'text', values: ['processing', 'ready', 'failed'] },
			{ name: 'model', kind: 'text' },
			{ name: 'search', kind: 'text', description: 'Text to find in the prompt.' },
			{
				name: 'created_after',
				kind: 'text',
				description: 'Only what was created at or after this time.',
			},
			{
				name: 'created_before',
				kind: 'text',
				description: 'Only what was created before this time.',
			},
			{ name: 'page', kind: 'number', description: 'Page number. Defaults to 1.' },
			{ name: 'limit', kind: 'number', description: 'Items per page. Defaults to 20.' },
		],
		description: "Lists the workspace's generations, newest first.",
		items: 'generations',
	},
	{
		id: 'getGeneration',
		tag: 'Generations',
		title: 'Get a generation',
		method: 'GET',
		path: '/generations/{id}',
		inPath: [{ name: 'id', kind: 'text', required: true }],
		fields: [
			{
				name: 'wait',
				kind: 'number',
				description: 'Seconds to hold the answer while it is `processing`.',
			},
		],
		description:
			'Returns a generation. With `wait`, the answer is held until it ends or the seconds run out, so repeat it while `status` is `processing`.',
		items: 'outputs',
	},
	{
		id: 'deleteGeneration',
		tag: 'Generations',
		title: 'Delete a generation',
		method: 'DELETE',
		path: '/generations/{id}',
		inPath: [{ name: 'id', kind: 'text', required: true }],
		fields: [],
		description: 'Deletes a generation and its file. One still `processing` cannot be deleted.',
	},
	{
		id: 'openGenerationEdit',
		tag: 'Generations',
		title: 'Create an edit',
		method: 'POST',
		path: '/generations/{id}/edit',
		inPath: [{ name: 'id', kind: 'text', required: true }],
		fields: [],
		description:
			'Returns the `edit_id` of a ready generated or persona video, to pass to `POST /posts` or `POST /renders`. The edit is made on the first call, and later calls return the same one.',
	},
	{
		id: 'improveGenerationPrompt',
		tag: 'Generations',
		title: 'Improve a prompt',
		method: 'POST',
		path: '/generations/improve',
		inPath: [],
		fields: [
			{
				name: 'model',
				kind: 'text',
				required: true,
				description: 'Model `id` from `GET /models`.',
			},
			{
				name: 'mode',
				kind: 'text',
				required: true,
				values: ['text', 'image', 'frames', 'references', 'edit', 'control'],
				description:
					'How the inputs are used. A voice takes `text` only. - `text`: from the prompt alone. - `image`: animates one image as the first frame (video). - `frames`: goes from a first to a last image (video). - `references`: borrows a person, product, style, voice or sound from the inputs, or edits the images. - `edit`: redraws a video, swaps a person or object in it, or upscales it (video). - `control`: moves one image with the motion of a video (video).',
			},
			{ name: 'prompt', kind: 'text', required: true },
			{
				name: 'seconds',
				kind: 'number',
				description: 'Length of the video, so the prompt fits it.',
			},
		],
		description:
			"Rewrites a short request into a detailed prompt suited to the chosen model, in the same language. It costs the model's `improve_credits`, refunded if it fails.",
	},
	{
		id: 'rateGeneration',
		tag: 'Generations',
		title: 'Rate a generation',
		method: 'POST',
		path: '/generations/{id}/feedback',
		inPath: [{ name: 'id', kind: 'text', required: true }],
		fields: [
			{ name: 'vote', kind: 'text', required: true, values: ['up', 'down'] },
			{
				name: 'reason',
				kind: 'text',
				values: [
					'prompt_ignored',
					'defects',
					'bad_motion',
					'not_realistic',
					'speech_wrong',
					'other',
				],
				description:
					'Why the result was not good. `speech_wrong` means a word, name or number was said wrong.',
			},
		],
		description:
			'Rates a generation up or down, or clears the rating with `null`. A `down` also cancels its scheduled posts.',
	},
	{
		id: 'requestGenerationRefund',
		tag: 'Generations',
		title: 'Request a refund',
		method: 'POST',
		path: '/generations/{id}/refund',
		inPath: [{ name: 'id', kind: 'text', required: true }],
		fields: [
			{
				name: 'reason',
				kind: 'text',
				required: true,
				values: [
					'prompt_ignored',
					'defects',
					'bad_motion',
					'not_realistic',
					'speech_wrong',
					'other',
				],
				description:
					'Why the result was not good. `speech_wrong` means a word, name or number was said wrong.',
			},
			{
				name: 'note',
				kind: 'text',
				required: true,
				description: 'What was wrong, in a sentence or two.',
			},
		],
		description:
			'Asks the team to review a `ready` result and refund its credits. One request per generation, and not after it was downloaded or posted. Follow it in `refund_status`.',
	},
	{
		id: 'downloadGeneration',
		tag: 'Generations',
		title: 'Download a generation',
		method: 'GET',
		path: '/generations/{id}/download',
		inPath: [{ name: 'id', kind: 'text', required: true }],
		fields: [],
		description:
			'Returns a link to the full-quality file of a `ready` generation, valid for 6 hours. After the download its credits can no longer be asked back, and one with a refund request answers `409`.',
	},
	{
		id: 'deleteGenerations',
		tag: 'Generations',
		title: 'Delete generations',
		method: 'POST',
		path: '/generations/bulk-delete',
		inPath: [],
		fields: [
			{
				name: 'generation_ids',
				kind: 'text',
				list: true,
				required: true,
				description: 'Generations to delete, up to 100. Repeated IDs count once.',
			},
		],
		description:
			'Deletes many generations and their files at once. One still `processing` comes back in `failed`.',
	},
	{
		id: 'listWebhooks',
		tag: 'Webhooks',
		title: 'List webhooks',
		method: 'GET',
		path: '/webhooks',
		inPath: [],
		fields: [
			{ name: 'page', kind: 'number', description: 'Page number. Defaults to 1.' },
			{ name: 'limit', kind: 'number', description: 'Items per page. Defaults to 20.' },
			{ name: 'status', kind: 'text', values: ['active', 'paused', 'disabled'] },
			{
				name: 'event',
				kind: 'text',
				values: [
					'connection.connected',
					'connection.disconnected',
					'post.published',
					'post.failed',
					'generation.ready',
					'generation.failed',
					'submission.completed',
					'submission.failed',
					'render.completed',
					'render.failed',
					'broadcast.clip_ready',
				],
			},
			{ name: 'search', kind: 'text', description: 'Text to find in the address.' },
		],
		description: "Lists the workspace's webhooks, newest first.",
		items: 'webhooks',
	},
	{
		id: 'createWebhook',
		tag: 'Webhooks',
		title: 'Create a webhook',
		method: 'POST',
		path: '/webhooks',
		inPath: [],
		fields: [
			{
				name: 'url',
				kind: 'text',
				required: true,
				description: 'Public `https` address that receives a `POST` per event.',
			},
			{
				name: 'events',
				kind: 'text',
				list: true,
				required: true,
				values: [
					'connection.connected',
					'connection.disconnected',
					'post.published',
					'post.failed',
					'generation.ready',
					'generation.failed',
					'submission.completed',
					'submission.failed',
					'render.completed',
					'render.failed',
					'broadcast.clip_ready',
				],
				description: 'Events to receive, each one once.',
			},
		],
		description: "Registers an address to receive the workspace's events, up to 10 per workspace.",
	},
	{
		id: 'bulkDeleteWebhooks',
		tag: 'Webhooks',
		title: 'Delete webhooks',
		method: 'POST',
		path: '/webhooks/bulk-delete',
		inPath: [],
		fields: [
			{
				name: 'webhook_ids',
				kind: 'text',
				list: true,
				required: true,
				description: 'Webhooks to delete, up to 50. Repeated IDs count once.',
			},
		],
		description: 'Deletes several webhooks at once.',
	},
	{
		id: 'getWebhook',
		tag: 'Webhooks',
		title: 'Get a webhook',
		method: 'GET',
		path: '/webhooks/{id}',
		inPath: [{ name: 'id', kind: 'text', required: true }],
		fields: [],
		description: 'Returns a webhook. The secret appears only when it is created or rotated.',
	},
	{
		id: 'updateWebhook',
		tag: 'Webhooks',
		title: 'Update a webhook',
		method: 'PATCH',
		path: '/webhooks/{id}',
		inPath: [{ name: 'id', kind: 'text', required: true }],
		fields: [
			{
				name: 'url',
				kind: 'text',
				description: 'Public `https` address that receives a `POST` per event.',
			},
			{
				name: 'events',
				kind: 'text',
				list: true,
				values: [
					'connection.connected',
					'connection.disconnected',
					'post.published',
					'post.failed',
					'generation.ready',
					'generation.failed',
					'submission.completed',
					'submission.failed',
					'render.completed',
					'render.failed',
					'broadcast.clip_ready',
				],
				description: 'Events to receive, each one once.',
			},
			{
				name: 'status',
				kind: 'text',
				values: ['active', 'paused'],
				description: '`active` also turns a `disabled` webhook back on.',
			},
		],
		description:
			'Changes the address or events, pauses it, or turns it back on. The secret stays the same.',
	},
	{
		id: 'deleteWebhook',
		tag: 'Webhooks',
		title: 'Delete a webhook',
		method: 'DELETE',
		path: '/webhooks/{id}',
		inPath: [{ name: 'id', kind: 'text', required: true }],
		fields: [],
		description: 'Stops it at once, including repeats already scheduled.',
	},
	{
		id: 'rotateWebhookSecret',
		tag: 'Webhooks',
		title: 'Rotate the secret',
		method: 'POST',
		path: '/webhooks/{id}/rotate-secret',
		inPath: [{ name: 'id', kind: 'text', required: true }],
		fields: [],
		description:
			'Creates a new secret. For 24 hours each delivery is signed with both, so you can swap yours without losing an event.',
	},
	{
		id: 'testWebhook',
		tag: 'Webhooks',
		title: 'Send a test event',
		method: 'POST',
		path: '/webhooks/{id}/test',
		inPath: [{ name: 'id', kind: 'text', required: true }],
		fields: [],
		description:
			'Sends a `webhook.test` event right away and returns how your server answered. It works on a paused webhook and is not repeated.',
	},
	{
		id: 'listWebhookDeliveries',
		tag: 'Webhooks',
		title: 'List deliveries',
		method: 'GET',
		path: '/webhooks/{id}/deliveries',
		inPath: [{ name: 'id', kind: 'text', required: true }],
		fields: [
			{ name: 'page', kind: 'number', description: 'Page number. Defaults to 1.' },
			{ name: 'limit', kind: 'number', description: 'Items per page. Defaults to 20.' },
			{ name: 'status', kind: 'text', values: ['pending', 'delivered', 'failed'] },
			{
				name: 'event',
				kind: 'text',
				values: [
					'connection.connected',
					'connection.disconnected',
					'post.published',
					'post.failed',
					'generation.ready',
					'generation.failed',
					'submission.completed',
					'submission.failed',
					'render.completed',
					'render.failed',
					'broadcast.clip_ready',
					'webhook.test',
				],
			},
			{
				name: 'created_after',
				kind: 'text',
				description: 'Only what was created at or after this time.',
			},
			{
				name: 'created_before',
				kind: 'text',
				description: 'Only what was created before this time.',
			},
		],
		description: 'Lists what was sent to a webhook, newest first, with the outcome of each.',
		items: 'deliveries',
	},
	{
		id: 'redeliverWebhookDeliveries',
		tag: 'Webhooks',
		title: 'Send deliveries again',
		method: 'POST',
		path: '/webhooks/{id}/deliveries/redeliver',
		inPath: [{ name: 'id', kind: 'text', required: true }],
		fields: [
			{
				name: 'delivery_ids',
				kind: 'text',
				list: true,
				required: true,
				description: 'Deliveries to send again, up to 100. Repeated IDs count once.',
			},
		],
		description:
			'Queues finished deliveries to be sent again, with the same body and `event_id` and a new round of repeats.',
	},
	{
		id: 'getWebhookDelivery',
		tag: 'Webhooks',
		title: 'Get a delivery',
		method: 'GET',
		path: '/webhooks/{id}/deliveries/{deliveryId}',
		inPath: [
			{ name: 'id', kind: 'text', required: true },
			{ name: 'deliveryId', kind: 'text', required: true },
		],
		fields: [],
		description: 'Returns a delivery with the exact text that was sent.',
	},
	{
		id: 'createChatCompletion',
		tag: 'Text',
		title: 'Create a chat completion',
		method: 'POST',
		path: '/chat/completions',
		open: true,
		inPath: [],
		fields: [
			{
				name: 'model',
				kind: 'text',
				required: true,
				description: 'Model `id` from `GET /models` with `endpoint: chat_completions`.',
			},
			{
				name: 'messages',
				kind: 'json',
				required: true,
				example: '[{}]',
				description:
					'Conversation turns as `{ role, content }`. On models that take images, `content` can mix text and `image_url` parts.',
			},
			{ name: 'max_tokens', kind: 'number' },
			{ name: 'temperature', kind: 'number' },
			{ name: 'tools', kind: 'json', example: '[{}]' },
			{ name: 'tool_choice', kind: 'json', example: '"text"' },
			{
				name: 'response_format',
				kind: 'json',
				example: '{}',
				description:
					'`{ type: "json_schema", json_schema }` for a structured answer, where the model supports it.',
			},
		],
		description:
			'OpenAI-compatible chat completions for every chat model in `GET /models`, billed by the token. Streaming, tools, images and structured answers work where the model supports them.',
	},
	{
		id: 'createEmbeddings',
		tag: 'Text',
		title: 'Create embeddings',
		method: 'POST',
		path: '/embeddings',
		open: true,
		inPath: [],
		fields: [
			{
				name: 'model',
				kind: 'text',
				required: true,
				description: 'Model `id` from `GET /models` with `endpoint: embeddings`.',
			},
			{
				name: 'input',
				kind: 'json',
				required: true,
				example: '"text"',
				description: 'Text, or list of texts, to embed.',
			},
			{ name: 'dimensions', kind: 'number' },
			{ name: 'encoding_format', kind: 'text', values: ['float', 'base64'] },
		],
		description:
			'OpenAI-compatible embeddings for every embedding model in `GET /models`, billed by the token. `usage.credits` reports the cost.',
	},
];
