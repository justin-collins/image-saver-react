import { useState } from "react";
import { Button, Tooltip } from "@mantine/core";
import { IconArrowLeft, IconArrowRight, IconDownload, IconInfoCircle, IconPhoto, IconPhotoCancel, IconRotateClockwise2 } from "@tabler/icons-react";
import styles from './media-detail-header.module.css';
import { useMediaContext } from "@iv/context";

export const MediaDetailHeader = () => {
	const { 
		mediaList,
		selectedMedia,
		rotateMedia,
		setSelectedMedia,
		setSelectedMediaByIndex
	} = useMediaContext();
	
	const defaultRotationDeg = 90;
	const slideshowMsPerMedia = 1000;
	let currentMediaIndex = mediaList.findIndex(m => m.id === selectedMedia?.id);
	
	const [slideshowTimer, setSlideshowTimer] = useState<number | undefined>();

	const clampMediaId = (newIndex: number): number => {
		if (newIndex > mediaList.length - 1) return 0;
		if (newIndex < 0) return mediaList.length - 1;
		return newIndex;
	};

	const previousMedia = () => {
		currentMediaIndex = clampMediaId(currentMediaIndex-1);
		setSelectedMediaByIndex(currentMediaIndex);
	};

	const nextMedia = () => {
		currentMediaIndex = clampMediaId(currentMediaIndex+1);
		setSelectedMediaByIndex(currentMediaIndex);
	};

	const rotateSelectedMedia = async () => {
		if (!selectedMedia) return;

		const newRotation = selectedMedia.rotation + defaultRotationDeg;
		const rotatedMedia = await rotateMedia(selectedMedia, newRotation);
		setSelectedMedia(rotatedMedia);
	};

	const downloadMedia = () => {
		if (!selectedMedia?.url) return;
		window.api.MediaService.download(selectedMedia?.url);
	};

	const toggleSlideshow = () => {
		if (slideshowTimer) stopSlideshow();
		else startSlideshow();
	};

	const startSlideshow = () => {
		setSlideshowTimer(window.setInterval(() => {
			nextMedia();
		}, slideshowMsPerMedia));
	};

	const stopSlideshow = () => {
		clearInterval(slideshowTimer);
		setSlideshowTimer(undefined);
	};

	const toggleInfo = () => {

	};

	return (
		<div className={styles.mediaDetailHeader}>
			<nav className={styles.navContainer}>
				<Tooltip label="Previous"><Button onClick={previousMedia}><IconArrowLeft /></Button></Tooltip>
				<Tooltip label="Next"><Button onClick={nextMedia}><IconArrowRight /></Button></Tooltip>
				<Tooltip label="Rotate"><Button onClick={rotateSelectedMedia}><IconRotateClockwise2 /></Button></Tooltip>
				<Tooltip label="Start Slideshow"><Button onClick={toggleSlideshow}>{!slideshowTimer ? <IconPhoto /> : <IconPhotoCancel /> }</Button></Tooltip>
				<Tooltip label="Download"><Button onClick={downloadMedia}><IconDownload /></Button></Tooltip>
				<Tooltip label="Information"><Button onClick={toggleInfo}><IconInfoCircle /></Button></Tooltip>
			</nav>
		</div>
	);
};