import React, { useEffect, useState, useContext } from 'react';
import axios from "axios";
import { makeStyles } from '@material-ui/core/styles';
// import { Switch, Route, Link } from 'react-router-dom';
import Button from '@material-ui/core/Button';
//import Table from "components/Table/Table.js";
import Table from '@material-ui/core/Table';
import TableBody from '@material-ui/core/TableBody';
import TableCell from '@material-ui/core/TableCell';
import TableContainer from '@material-ui/core/TableContainer';
import TableHead from '@material-ui/core/TableHead';
import TablePagination from '@material-ui/core/TablePagination';
import TableRow from '@material-ui/core/TableRow';
import Typography from '@material-ui/core/Typography';
import BlueRadio from 'components/Radio/BlueRadio';
import { UserContext } from "../../UserContext";
import { NoGroup, JumpButton, DisplayPageHeader, MessageToUser } from 'CustomComponents/CustomComponents.js';
import { hasGroup } from 'views/functions';
//import { red, blue, green, deepOrange, deepPurple } from '@material-ui/core/colors';
// import { updateLanguageServiceSourceFile } from 'typescript';
//import { BlankArea } from 'CustomComponents/CustomComponents';
import globalStyles from "assets/globalStyles";

const vcPrefix = "vicecaptain-"
const cPrefix = "captain-"
var firsTime = true;

export default function Captain() {
    //const classes = useStyles();
    const gClasses = globalStyles();
		
		const [iHaveGroup, setIHaveGroup] = useState(false);
    const [selectedViceCaptain, SetSelectedViceCaptain] = useState("");
    const [selectedCaptain, SetSelectedCaptain] = useState("");
    const [teamArray, setTeamArray] = useState([]);
    const [tournamentStated, setTournamentStarted] = useState(false);
    const [registerStatus, setRegisterStatus] = useState(0);
    const [timeLeft, setTimeLeft] = useState(0);
    //const [firstTime, setFirstTime] = useState(true);
		var myGid = localStorage.getItem("gid");
		var myUid = localStorage.getItem("uid");
		//console.log(myGid, myUid);
		

    useEffect(() => {
			//console.log(firsTime);
			async function getTeam(gid, uid) {
				try {
					var myUrl = `${process.env.REACT_APP_AXIOS_BASEPATH}/user/myteamwos/${gid}/${uid}`;
					const teamResponse = await axios.get(myUrl);
					setTeamArray(teamResponse.data[0].players);
					localStorage.setItem("captainList", JSON.stringify(teamResponse.data[0].players));
				} catch (e) {
					console.log(e);
				}
			}
			async function getCaptainNames(gid, uid) {
				try {
					let myUrl = `${process.env.REACT_APP_AXIOS_BASEPATH}/user/getcaptain/${gid}/${uid}`;
					var response = await axios.get(myUrl);
					//console.log(response.data);
					if (response.data.length > 0) {
						SetSelectedCaptain(response.data[0].captainName);
						SetSelectedViceCaptain(response.data[0].viceCaptainName)
							//localStorage.setItem("captain", JSON.stringify(response.data[0].captainName));
							//localStorage.setItem("viceCaptain", JSON.stringify(response.data[0].viceCaptainName));
					}				
				} catch (e) {
					console.log(e);
				}
			}
			async function getBalanceTime(gid) {
				try {
					var response = await axios.get(`${process.env.REACT_APP_AXIOS_BASEPATH}/group/gamestarted/${localStorage.getItem("gid")}`);
					if (response.data > 0) {
						console.log("GT0");
            console.log(response.data);
						setTournamentStarted(false);
						setTimeLeft(response.data)
					} else {
            console.log("LT0");
						setTournamentStarted(true);
					}				
				} catch (e) {
					console.log(e);
				}
			}
			if (firsTime) {
				if (hasGroup()) {
					setIHaveGroup(true);
					try {
						let tmp = JSON.parse(localStorage.getItem("captainList"));
						if (tmp != null) setTeamArray(tmp);
					} catch {}
					getTeam(myGid, myUid);
					getCaptainNames(myGid, myUid);
					getBalanceTime(myGid);
				} else {
					setIHaveGroup(false);
				}
				firsTime = false;
			}
			if (timeLeft > 0) {
				let dummy = 0;
				setTimeout(() => setTimeLeft(timeLeft-5), 5000);
			} 
			else
				setTournamentStarted(true);
    }, [timeLeft])

    // function handleTimer() {}

    function ShowResisterStatus() {
        // console.log(`Status is ${registerStatus}`);
        let myMsg;
        let errmsg = true;
        switch (registerStatus) {
          case 200:
            myMsg = "Successfully updated Captain / ViceCaptain details";
            errmsg = false;
            break;
          case 0:
            myMsg = "";
            break;
          default:
            myMsg = "Error updating Captain / ViceCaptain details";
            break;
        }
        let myClass = (errmsg) ? gClasses.error : gClasses.nonerror;
        return(
          <div>
            <Typography align="center" className={myClass}>{myMsg}</Typography>
          </div>
        );
      }



    function handleSelectedCaptain(newCap) {
			console.log(selectedCaptain);
			console.log(newCap);
			console.log(selectedViceCaptain);
			if (!tournamentStated) {
				if (newCap === selectedViceCaptain) {
						SetSelectedViceCaptain("");
				}
				SetSelectedCaptain(newCap);
			}
			//setRegisterStatus(0);
    };

    function handleSelectedViceCaptain(newViceCap) {
        setRegisterStatus(0);
        if (!tournamentStated) {
            if (newViceCap === selectedCaptain)
                SetSelectedCaptain("");
            SetSelectedViceCaptain(newViceCap);
        }
    };


    async function updateCaptain() {
        // console.log("upd captin vc details");
        var tmp = teamArray.find(x => x.playerName === selectedCaptain);
        let capPid = (tmp) ?  tmp.pid : 0;
        tmp = teamArray.find(x => x.playerName === selectedViceCaptain);
        let vicecapPid = (tmp) ?  tmp.pid : 0;
        var myUrl = `${process.env.REACT_APP_AXIOS_BASEPATH}/user/captainvicecaptain/${localStorage.getItem("gid")}/${localStorage.getItem("uid")}/${capPid}/${vicecapPid}`;
        // console.log(myUrl);
        const resp = await  axios.get(myUrl);
        // console.log(resp.status)
        setRegisterStatus(resp.status);
       }



    function DisplayCaptainSelectButton() {
			return (
			<div align="center">
			{(!tournamentStated) &&
				<Button variant="contained" color="primary" size="small" className={gClasses.button} onClick={updateCaptain}>Update</Button>
			}
			</div>
			);
    }

    function ShowCaptainViceCaptain() {
        const fit = { width: "1%", whiteSpace: "nowrap", paddingLeft: 8, paddingRight: 8 };
        const head = { textTransform: "none", fontSize: 14, fontWeight: 700, letterSpacing: 0,
            color: "var(--apl-night)", padding: "12px 8px" };
        const cell = { padding: "8px", fontSize: 14 };

        function Pick({ label, title, active, onPick }) {
            return (
                <button type="button" aria-label={title} aria-pressed={active} disabled={tournamentStated} onClick={onPick}
                    style={{ width: 40, height: 40, borderRadius: "50%", fontWeight: 700,
                        border: "2px solid " + (active ? "var(--apl-sky-deep)" : "var(--apl-line)"),
                        background: active ? "var(--apl-pitch)" : "#fff",
                        color: active ? "var(--apl-night)" : "var(--apl-muted)",
                        cursor: tournamentStated ? "default" : "pointer",
                        opacity: tournamentStated && !active ? 0.4 : 1 }}>
                    {label}
                </button>
            );
        }

        return (
            <TableContainer className="apl-card" style={{ padding: 0, overflowX: "auto" }}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell style={head}>Player Name</TableCell>
                            <TableCell style={{ ...head, ...fit }} align="center">Captain</TableCell>
                            <TableCell style={{ ...head, ...fit }} align="center">Vice Captain</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {teamArray.map(x => {
                            const isC = selectedCaptain === x.playerName;
                            const isVC = selectedViceCaptain === x.playerName;
                            return (
                                <TableRow key={x.playerName} style={{ background: isC || isVC ? "#FFF8E6" : "#fff" }}>
                                    <TableCell style={{ ...cell, fontWeight: isC || isVC ? 700 : 400 }}>{x.playerName}</TableCell>
                                    <TableCell style={{ ...cell, ...fit }} align="center">
                                        <Pick label="C" title={"Captain: " + x.playerName} active={isC} onPick={() => handleSelectedCaptain(x.playerName)} />
                                    </TableCell>
                                    <TableCell style={{ ...cell, ...fit }} align="center">
                                        <Pick label="VC" title={"Vice Captain: " + x.playerName} active={isVC} onPick={() => handleSelectedViceCaptain(x.playerName)} />
                                    </TableCell>
                                </TableRow>
                            );
                        })}
                    </TableBody>
                </Table>
            </TableContainer>
        );
    }

    function DisplayTournamentStarted() {
        if (tournamentStated) {
					return (
							<Typography className={gClasses.error} align="center">(cannot update after tournament has started.)</Typography>
					);
        } else {
            let x = timeLeft;
            let days = Math.trunc(x / 86400);
            // console.log(days);
            x = x % 86400;
            let h = Math.trunc(x / 3600);
            x = x % 3600;
            let m = Math.trunc( x / 60);
            let s = x % 60;
            let strD = (days > 0) ? `${days}d ` : "";
            let strH = ("0" + h).slice(-2);
            let strM = ("0" + m).slice(-2);
            let strS = ("0" + s).slice(-2);
            return (
                <Typography className={gClasses.nonerror} align="center">(Update will be disabled after {strD}{strH}:{strM}:{strS})</Typography>
            );
        }
    }

    function ShowJumpButtons() {
        return (
        <div>
            <br />
            <JumpButton page={process.env.REACT_APP_HOME} text="Home" />
        </div>
        )
    }

		return (
		<div>
		{(iHaveGroup) &&
		<div className={gClasses.root} key="cpataininfo">
			<DisplayPageHeader headerName="Captain/ViceCaptain" groupName={localStorage.getItem("groupName")} tournament={localStorage.getItem("tournament")}/>
			<DisplayTournamentStarted/>
			<ShowCaptainViceCaptain/>
			<br/>
			<ShowResisterStatus/>
			<br/>
			<DisplayCaptainSelectButton/>
			<ShowJumpButtons />
			<br />
		</div>
		}
		{(!iHaveGroup) &&
			<NoGroup/>
		}
		</div>
		)
}
