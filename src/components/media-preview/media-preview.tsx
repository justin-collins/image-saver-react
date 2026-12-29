import { useState } from "react";
import { useNavigate } from "react-router";
import { ActionIcon, Button, Text, Tooltip } from "@mantine/core";
import { notifications } from '@mantine/notifications';
import { IconTrash } from "@tabler/icons-react";
import { Media } from "@api/media/media.types";
import styles from './media-preview.module.css';
import { MediaRenderer } from "@iv/components";
import { useMediaContext } from "@iv/context";
import { routes } from "@iv/routing";

export interface MediaPreviewProps {
	media: Media;
}

export const MediaPreview = ({ media }: MediaPreviewProps) => {
	const { setSelectedMedia, trashMedia } = useMediaContext();
	const navigate = useNavigate();
	
	const [showConfirmTrash, setShowConfirmTrash] = useState(false);

	const navigateToMediaDetail = (media: Media) => {
		setSelectedMedia(media);
		navigate(`${routes.media}/${media.id}`);
	};

	const trashMediaConfirmed = () => {
		trashMedia(media);
		notifications.show({ message: 'Media Trashed' });
	};

	return (
		<div className={styles.mediaPreview} onClick={() => navigateToMediaDetail(media)}>
			<MediaRenderer media={media} />
			
			<div onClick={e => e.stopPropagation()}>
				{!showConfirmTrash ? (
					<div className={styles.mediaTitle}>
						<Text lineClamp={6}>{media.title}</Text>
						<Tooltip label="Trash">
							<ActionIcon
								variant="light" 
								aria-label="Trash" 
								color="red"
								onClick={() => setShowConfirmTrash(true)}
							>
								<IconTrash />
							</ActionIcon>
						</Tooltip>
					</div>
				) : 
					<div className={styles.confirmTrash}>
						<Text ta="center">Trashing <Text c="dimmed" lineClamp={6} component="span">&quot;{media.title}&quot;</Text></Text>
						<div className={styles.buttonWrapper}>
							<Button color="red" onClick={trashMediaConfirmed}>Trash</Button>
							<Button variant="outline" onClick={() => setShowConfirmTrash(false)}>Cancel</Button>
						</div>
					</div>
				}
			</div>
		</div>
	);
};