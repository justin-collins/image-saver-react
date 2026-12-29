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
	let currentMediaIndex = mediaList.findIndex(m => m.id === selectedMedia?.id);

	const previousMedia = () => {
		currentMediaIndex--;
		setSelectedMediaByIndex(currentMediaIndex);
	};

	const nextMedia = () => {
		currentMediaIndex++;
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

	};

	const toggleInfo = () => {

	};

	return (
		<div className={styles.mediaDetailHeader}>
			<nav className={styles.navContainer}>
				<Tooltip label="Previous"><Button onClick={previousMedia}><IconArrowLeft /></Button></Tooltip>
				<Tooltip label="Next"><Button onClick={nextMedia}><IconArrowRight /></Button></Tooltip>
				<Tooltip label="Rotate"><Button onClick={rotateSelectedMedia}><IconRotateClockwise2 /></Button></Tooltip>
				<Tooltip label="Start Slideshow"><Button onClick={toggleSlideshow}><IconPhoto /></Button></Tooltip>
				<Tooltip label="Download"><Button onClick={downloadMedia}><IconDownload /></Button></Tooltip>
				<Tooltip label="Information"><Button onClick={toggleInfo}><IconInfoCircle /></Button></Tooltip>
			</nav>
		</div>
	);
};