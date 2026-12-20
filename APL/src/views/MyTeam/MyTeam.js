import React, { useEffect, useState } from 'react';
import Container from '@material-ui/core/Container';
import axios from "axios";
import Drawer from '@material-ui/core/Drawer';
import Box from '@material-ui/core/Box';
import Grid from "@material-ui/core/Grid";
import Accordion from '@material-ui/core/Accordion';
import AccordionSummary from '@material-ui/core/AccordionSummary';
import AccordionDetails from '@material-ui/core/AccordionDetails';
import ExpandMoreIcon from '@material-ui/icons/ExpandMore';
import ArrowDropDownIcon from '@material-ui/icons/ArrowDropDown';
import ScoreIcon from '@material-ui/icons/Info';
import Typography from '@material-ui/core/Typography';

import Table from '@material-ui/core/Table';
import TableBody from '@material-ui/core/TableBody';
import TableCell from '@material-ui/core/TableCell';
import TableContainer from '@material-ui/core/TableContainer';
import TableHead from '@material-ui/core/TableHead';
import TablePagination from '@material-ui/core/TablePagination';
import TableRow from '@material-ui/core/TableRow';

import VsCancel from "CustomComponents/VsCancel";


/*
import Table from '@material-ui/core/Table';
import TableBody from '@material-ui/core/TableBody';
import TableCell from '@material-ui/core/TableCell';
import TableContainer from '@material-ui/core/TableContainer';
import TableHead from '@material-ui/core/TableHead';
import TablePagination from '@material-ui/core/TablePagination';
import TableRow from '@material-ui/core/TableRow';
import { makeStyles } from '@material-ui/core/styles';
import GridItem from "components/Grid/GridItem.js";
import Card from "components/Card/Card.js";
import CardBody from "components/Card/CardBody.js";
import Avatar from "@material-ui/core/Avatar"
*/

// import { UserContext } from "../../UserContext";
// import { Typography } from '@material-ui/core';
// import CardAvatar from "components/Card/CardAvatar.js";
import { NoGroup, DisplayPageHeader, BlankArea, JumpButton, DisplayMyPlayers } from 'CustomComponents/CustomComponents.js';
import { hasGroup } from 'views/functions';
import { Divider } from '@material-ui/core';
import globalStyles from "assets/globalStyles";
import RoleIcon from 'CustomComponents/RoleIcons';


//const playerRoles = ["Batsman", "Bowler", "AllRounder", "Wk"];
//const drawerWidth = 100;

/*
import {orange, deepOrange}  from '@material-ui/core/colors';

const useStyles = makeStyles((theme) => ({
  margin: {
      margin: theme.spacing(1),
  },
  image: {
      height: "200px"
  },
  drawer: {
      width: drawerWidth,
      flexShrink: 0,
  },
  drawerPaper: {
    width: drawerWidth,
  },
  drawerHeader: {
    display: 'flex',
    alignItems: 'center',
    padding: theme.spacing(0, 1),
    // necessary for content to be below app bar
    ...theme.mixins.toolbar,
    justifyContent: 'flex-start',
  },
  large: {
    width: theme.spacing(12),
    height: theme.spacing(12),
  },
  medium: {
    width: theme.spacing(7),
    height: theme.spacing(7),
  },
	heading: {
    fontSize: theme.typography.pxToRem(15),
    fontWeight: theme.typography.fontWeightRegular,
  },
}));

*/

const NoInit = "NOINIT"

export default function MyTeam() {
    // const { user } = useContext(UserContext);
    // const theme = useTheme();

  //const classes = useStyles();
  const gClasses = globalStyles();

  const [teamArray, setTeamArray] = useState([]);
	const [auctionStatus, setAuctionStatus] = useState(NoInit);
	const [groupMembers, setGroupMembers] = useState([]);
	const [groupAvaiable, setgroupAvaiable] = useState(hasGroup());
	const [teamDrawer, setTeamDrawer] = useState("");
	const [currentFranchiseName, setCurrentFranchiseName] = useState("");
	const [franchiseTeam, setFranchiseTeam] = useState([]);
	const [expandedPanel, setExpandedPanel] = useState(false);
	const [selectedUid, setSelectedUid] = useState("");
	const [selectedRole, setSelectedRole] = useState("Batsman");
  const handleAccordionChange = (panel) => (event, isExpanded) => {
    //console.log({ event, isExpanded });
    setExpandedPanel(isExpanded ? panel : false);
  };


  useEffect(() => {
    if (localStorage.getItem("team")) 
    setTeamArray(JSON.parse(localStorage.getItem("team")));
		
		const getAuctionStatus = async ()  => {
			if (hasGroup())
			{
				var response = await axios.get(`${process.env.REACT_APP_AXIOS_BASEPATH}/auction/status/${localStorage.getItem("gid")}`);
				setAuctionStatus(response.data);
				//console.log(response.data);	
			}
		}

		const getGroupMembers = async ()  => {
			if (hasGroup())
			{
				var response = await axios.get(`${process.env.REACT_APP_AXIOS_BASEPATH}/groupmember/allmember/${localStorage.getItem("gid")}`);
				setGroupMembers(response.data);
				//console.log(response.data);	
			}
		}

    const fetchTeam = async () => {
      try {
				var myTeamUrl = "";
				if (hasGroup())
				{
					var response = await axios.get(`${process.env.REACT_APP_AXIOS_BASEPATH}/user/myteam/${localStorage.getItem("gid")}/ALL`);
					setTeamArray(response.data);
					//console.log(response.data);
					localStorage.setItem("team", JSON.stringify(response.data));
				}
      } catch (e) {
          console.log(e)
      }
    }
    
		getGroupMembers();
		getAuctionStatus();
		fetchTeam();
  }, []);


  function ShowJumpButtons() {
    return (
      <div>
        <BlankArea />
        <JumpButton page={process.env.REACT_APP_HOME} text="Home" />
      </div>
    )
  }

	const ROLE_TABS = [
		{ role: "Batsman", label: "Batsman" },
		{ role: "Bowler", label: "Bowler" },
		{ role: "AllRounder", label: "All Rounder" },
		{ role: "Wk", label: "Wicket Keeper" },
	];

	// Franchises the user may look at: everyone once the auction is over, otherwise only their own.
	function getVisibleMembers() {
		if (auctionStatus === NoInit) return [];
		return (auctionStatus === "OVER") ? groupMembers : groupMembers.filter(x => x.uid == localStorage.getItem("uid"));
	}

	function ShowTeamViewer() {
		const myMembers = getVisibleMembers();
		if (myMembers.length === 0) return null;
		const ownUid = localStorage.getItem("uid");
		const member = myMembers.find(m => String(m.uid) === String(selectedUid))
			|| myMembers.find(m => String(m.uid) === String(ownUid))
			|| myMembers[0];
		const entry = teamArray.find(x => String(x.uid) === String(member.uid));
		const franchisePlayers = (entry && entry.players) ? entry.players : [];
		const byRole = (r) => franchisePlayers.filter(x => x.role && x.role.toUpperCase() === r.toUpperCase());
		const shown = byRole(selectedRole);

		return (
			<div>
				<label className="apl-field-label" htmlFor="franchiseSelect">Franchise</label>
				<select id="franchiseSelect" className="apl-select" value={member.uid}
					onChange={(e) => setSelectedUid(e.target.value)}>
					{myMembers.map(m =>
						<option key={m.uid} value={m.uid}>{m.displayName} ( {m.userName} )</option>
					)}
				</select>

				<div className="apl-roletabs" role="tablist" aria-label="Player role">
					{ROLE_TABS.map(t => {
						const active = t.role === selectedRole;
						return (
							<button key={t.role} type="button" role="tab" aria-selected={active}
								className={"apl-rolebtn" + (active ? " apl-rolebtn--active" : "")}
								onClick={() => setSelectedRole(t.role)}>
								<RoleIcon role={t.role} size={44} label={t.label} />
								<span className="apl-rolebtn-label">{t.label}</span>
								<span className="apl-rolebtn-count">{byRole(t.role).length}</span>
							</button>
						);
					})}
				</div>

				<div className="apl-rolepanel">
					{shown.length === 0
						? <div className="apl-card apl-empty">No players</div>
						: <TableContainer><DisplayMyPlayers players={shown} /></TableContainer>
					}
				</div>
			</div>
		);
	}

	return (
	<div>
	{(hasGroup()) &&
		<div>
			<DisplayPageHeader headerName="Team Members" hideEyebrow={true} groupName={localStorage.getItem("groupName")} tournament={localStorage.getItem("tournament")} />
			<Container component="main" maxWidth="xs">
				<ShowTeamViewer />
			</Container>
		</div>
	}
	{(!hasGroup()) && 
		<NoGroup/>
	}
	<Divider />
	<ShowJumpButtons />
	<BlankArea />	
	</div>
	)
};
