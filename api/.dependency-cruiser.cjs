/* global module */
module.exports = {
	forbidden: [
		{
			name: "routes-do-not-access-business-or-persistence-layers",
			comment:
				"Routes delegate to controllers and middleware; they must not access services, repositories, models or database configuration directly.",
			severity: "error",
			from: { path: "^src/routes/" },
			to: {
				path: "^src/(services|repositories|models|configs)/",
			},
		},
		{
			name: "controllers-do-not-access-persistence-or-transport-adapters",
			comment:
				"Controllers use services and mappers; persistence access belongs behind services and repositories.",
			severity: "error",
			from: { path: "^src/controllers/" },
			to: {
				path: "^src/(routes|middleware|repositories|configs|models)/",
			},
		},
		{
			name: "services-do-not-depend-on-delivery-or-configuration",
			comment:
				"Application services must not depend on HTTP delivery code or database configuration.",
			severity: "error",
			from: { path: "^src/services/" },
			to: {
				path: "^src/(routes|controllers|middleware|configs)/",
			},
		},
		{
			name: "repositories-do-not-depend-on-application-or-delivery",
			comment:
				"Repositories implement persistence and must not depend on services or HTTP delivery code.",
			severity: "error",
			from: { path: "^src/repositories/" },
			to: {
				path: "^src/(routes|controllers|middleware|services)/",
			},
		},
		{
			name: "domain-models-do-not-depend-on-outer-layers",
			comment:
				"Domain models may depend on other models and shared errors, but not on application, delivery, persistence, or transport layers.",
			severity: "error",
			from: { path: "^src/models/" },
			to: {
				path: "^src/(routes|controllers|middleware|services|repositories|configs|dtos|mappers)/",
			},
		},
	],
	options: {
		exclude: "(^|/)(tests|@types)(/|$)",
		doNotFollow: {
			path: "node_modules",
		},
	},
};
