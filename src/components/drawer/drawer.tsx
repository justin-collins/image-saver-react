import { ReactNode, useEffect, useState } from "react";
import { Indicator } from "@mantine/core";
import styles from "./drawer.module.css";
import { IconChevronRight } from "@tabler/icons-react";

export interface DrawerProps {
	children: ReactNode;
	showButton?: boolean;
	showIndicator?: boolean;
	open?: boolean;
}

export const Drawer = ({
	children,
	showButton = false,
	showIndicator = false,
	open = false
}: DrawerProps) => {
	const [isOpen, setIsOpen] = useState(open);
	const [indicator, setIndicator] = useState(showIndicator);

	useEffect(() => {
		if (open) {
			setIsOpen(open);
		}
	}, [open]);

	useEffect(() => {
		if (showIndicator) {
			setIndicator(showIndicator);
		}
	}, [showIndicator]);
	
	const toggleOpen = () => {
		setIsOpen(!isOpen);
	};

	return (
		<div className={`${styles.drawer} ${isOpen ? styles.open : ''}`}>
			<div className={styles.content}>
				{children}
			</div>

			{showButton &&
				<button className={styles.toggleButton} onClick={toggleOpen}>
					<Indicator offset={5} disabled={!indicator}>
						<IconChevronRight className={styles.chevronIcon}/>
					</Indicator>
				</button>
			}
		</div>
	);
};