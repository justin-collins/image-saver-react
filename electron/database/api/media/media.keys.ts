const serviceName = "MediaService";

export const MediaKeys = {
	GET_ALL: `${serviceName}:getall`,
	GET_ALL_TRASHED: `${serviceName}:getalltrashed`,
	GET_FILTERED: `${serviceName}:getfiltered`,
	GET_BYID: `${serviceName}:getById`,
	UPDATE: `${serviceName}:updateMedia`,
	TRASH: `${serviceName}:trash`,
	UNTRASH: `${serviceName}:untrash`,
	DELETE: `${serviceName}:delete`,
	DELETE_ALL_TRASHED: `${serviceName}:deletealltrashed`,
	DOWNLOAD: `${serviceName}:download`
};