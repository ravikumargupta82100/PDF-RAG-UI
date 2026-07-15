import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import Toolbar from "@mui/material/Toolbar";
import { NavLink } from "react-router-dom";

const drawerWidth = 240;

function Sidebar() {

    return (
        <Drawer
            variant="permanent"
            sx={{
                width: 300,

                flexShrink: 0,
                "& .MuiDrawer-paper": {
                    width: drawerWidth,
                    boxSizing: "border-box",
                },
            }}
        >

            <Toolbar />

            <List>

                <ListItem disablePadding>
                    <ListItemButton component={NavLink} to="/">
                        <ListItemText primary="Dashboard" />
                    </ListItemButton>
                </ListItem>

                <ListItem disablePadding>
                    <ListItemButton component={NavLink} to="/upload">
                        <ListItemText primary="Upload" />
                    </ListItemButton>
                </ListItem>

                <ListItem disablePadding>
                    <ListItemButton component={NavLink} to="/chat">
                        <ListItemText primary="AI Chat" />
                    </ListItemButton>
                </ListItem>

            </List>

        </Drawer>
    );
}

export default Sidebar;