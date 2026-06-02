"use client";

import { useState } from "react";
import React from "react";
import Link, { LinkProps } from "next/link";
import { Play, Menu, Clapperboard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { 
	Drawer, 
	Box, 
	Typography, 
	List, 
	ListItem, 
	ListItemButton, 
	ListItemIcon, 
	ListItemText, 
	Divider 
} from "@mui/material";

// Custom Link component to prevent prop leakage to DOM
const SafeLink = React.forwardRef<HTMLAnchorElement, LinkProps & { children: React.ReactNode }>(
  (props, ref) => {
    // Destructure MUI-specific props that might be passed down by ListItemButton
    const { 
      //@ts-ignore
      primaryTypographyProps, 
      children, 
      ...rest 
    } = props;
    return (
      <Link ref={ref} {...rest}>
        {children}
      </Link>
    );
  }
);
SafeLink.displayName = "SafeLink";

const GenreLinks = ({ 
	genres = [], 
	onClick 
}: { 
	genres?: { id: string | number; name: string }[];
	onClick?: () => void;
}) => (
	<div className="flex flex-col gap-2">
		<Button
			variant="outline"
			asChild
			onClick={onClick}
			className="justify-start">
			<Link
				href="/"
				className="flex items-center w-full">
				<Play className="mr-2 h-4 w-4" />
				All Genre
			</Link>
		</Button>
		{genres?.map(genre => (
			<Button
				key={genre.id}
				variant="outline"
				className="justify-start"
				asChild
				onClick={onClick}>
				<Link
					href={`/genre/${genre.name}/${genre.id}`}
					className="flex items-center w-full">
					<Play className="mr-2 h-4 w-4" />
					<span className="truncate">{genre.name}</span>
				</Link>
			</Button>
		))}
	</div>
);

export function MobileSideNav({ genres = [] }: { genres?: { id: string | number; name: string }[] }) {
	const [mobileOpen, setMobileOpen] = useState(false);

	const handleDrawerToggle = () => {
		setMobileOpen(!mobileOpen);
	};

	const drawer = (
		<Box sx={{ width: 280, p: 3 }}>
			<Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
				<Clapperboard size={24} />
				<Typography variant="h6" component="div" sx={{ fontWeight: 'bold' }}>
  Genres
</Typography>
			</Box>
			<Divider sx={{ mb: 2 }} />
			<List disablePadding>
				<ListItem disablePadding sx={{ mb: 1 }}>
					<ListItemButton 
						component={SafeLink} 
						href="/" 
						onClick={handleDrawerToggle}
						sx={{ borderRadius: 1, border: '1px solid', borderColor: 'divider' }}
					>
						<ListItemIcon sx={{ minWidth: 36 }}>
							<Play size={16} />
						</ListItemIcon>
						<ListItemText primary="All Genre" />
					</ListItemButton>
				</ListItem>
				{genres.map((genre) => (
					<ListItem key={genre.id} disablePadding sx={{ mb: 1 }}>
						<ListItemButton 
							component={SafeLink} 
							href={`/genre/${genre.name}/${genre.id}`}
							onClick={handleDrawerToggle}
							sx={{ borderRadius: 1, border: '1px solid', borderColor: 'divider' }}
						>
							<ListItemIcon sx={{ minWidth: 36 }}>
								<Play size={16} />
							</ListItemIcon>
							<ListItemText 
								primary={
									<Typography variant="body1" noWrap>
										{genre.name}
									</Typography>
								}
							/>
						</ListItemButton>
					</ListItem>
				))}
			</List>
		</Box>
	);

	return (
		<>
			<Button
				variant="ghost"
				size="icon"
				className="md:hidden mr-2"
				onClick={handleDrawerToggle}>
				<Menu />
			</Button>

			<Drawer
				variant="temporary"
				anchor="left"
				open={mobileOpen}
				onClose={handleDrawerToggle}
				ModalProps={{
					keepMounted: true, // Better open performance on mobile.
				}}
				sx={{
					display: { xs: 'block', md: 'none' },
					'& .MuiDrawer-paper': { 
						boxSizing: 'border-box', 
						width: 280,
						bgcolor: 'background.paper',
						color: 'text.primary',
						backgroundImage: 'none' // Remove default MUI paper gradient
					},
				}}
			>
				{drawer}
			</Drawer>
		</>
	);
}

export function DesktopSideNav({ genres = [] }: { genres?: { id: string | number; name: string }[] }) {
	return (
		<nav className="hidden md:flex w-60 p-4 border-r flex-col gap-2 sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto bg-background shrink-0">
			<GenreLinks genres={genres} />
		</nav>
	);
}
