import { IconUserSquare } from "@tabler/icons-react";
import { Media, MediaType } from "@api/media/media.types";
import styles from './media-renderer.module.css';

export interface MediaRendererProps {
	media: Media | undefined;
}

export const MediaRenderer = ({ media }: MediaRendererProps) => {
	const NAV_HEIGHT = 112;

	if (!media){
		return (
			<div>Error: Media Not Found</div>
		);
	}

	const calculateWidth = (): number => {
		if (media.rotation === 90 || media.rotation === 270) return window.innerHeight - NAV_HEIGHT;
		return window.innerWidth;
	};

	const calculateHeight = (): number => {
		if (media.rotation === 90 || media.rotation === 270) return window.innerWidth - NAV_HEIGHT;
		return window.innerHeight;
	};

	return (
		<div className={styles.mediaFrame}>
			{media.id ? 
				<>
				{media.type === MediaType.IMAGE || media.type === MediaType.GIF ? (
					<img className={styles.image} src={encodeURI(media.url)} style={{transform:`rotate(${media.rotation}deg)`, width: `${calculateWidth()}px`, height: `${calculateHeight()}px`}} loading="lazy" />
				): media.type === MediaType.VIDEO && (
					<video className={styles.video} src={encodeURI(media.url)} style={{transform:`rotate(${media.rotation}deg)`}} muted autoPlay loop controls={false}></video>
				)}
				</>
			:
				<div className={styles.filler}><IconUserSquare className={styles.tablerIcon}/></div>
			}
		</div>
	);
};