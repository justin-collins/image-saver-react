import { BrowserWindow, ipcMain } from 'electron';
import { MediaService } from './media.service';
import { MediaKeys } from './media.keys';
import { Media, MediaFilter } from './media.types';

export const MediaRouter = () => {
	ipcMain.handle(MediaKeys.GET_ALL, () => {
		return MediaService.getAllMedia();
	});
	ipcMain.handle(MediaKeys.GET_ALL_TRASHED, () => {
		return MediaService.getAllTrashedMedia();
	});
	ipcMain.handle(MediaKeys.GET_FILTERED, (event, filter: MediaFilter) => {
		return MediaService.getFilteredMedia(filter);
	});
	ipcMain.handle(MediaKeys.GET_BYID, (event, mediaId: number) => {
		return MediaService.getMediaById(mediaId);
	});
	ipcMain.handle(MediaKeys.UPDATE, (event, media: Media) => {
		return MediaService.updateMedia(media);
	});
	ipcMain.handle(MediaKeys.TRASH, (event, media: Media) => {
		return MediaService.trashMedia(media);
	});
	ipcMain.handle(MediaKeys.UNTRASH, (event, media: Media) => {
		return MediaService.untrashMedia(media);
	});
	ipcMain.handle(MediaKeys.DELETE, (event, media: Media) => {
		return MediaService.deleteMedia(media);
	});
	ipcMain.handle(MediaKeys.DELETE_ALL_TRASHED, () => {
		return MediaService.deleteAllTrashedMedia();
	});
	ipcMain.handle(MediaKeys.DOWNLOAD, (event, url: string) => {
		const window = BrowserWindow.fromWebContents(event.sender);

    	window?.webContents.downloadURL(url);
	});
};