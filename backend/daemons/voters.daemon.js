import colors from "colors";
import { api } from "../helpers/index.js";

let VOTERS = [];
let VOTEDBY = {};

const getVotedBy = (item) => {
	const who = item.owner;
	item.producers.forEach(producer => {
		VOTEDBY[producer] = VOTEDBY[producer] ? VOTEDBY[producer].concat([who]) : [who];
	});
};

export const startVotersDaemon = async () => {
  try {
    var voters = [];
    var more = true;
    var lower_bound = "";

    do {
      const votersInfo = await api('POST', 'chain', 'get_table_rows', {
		json: true,
		code: process.env.REACT_APP_VOTER_ACCOUNT,
		scope: process.env.REACT_APP_VOTER_ACCOUNT,
		table: "voters",
		table_key: "",
		lower_bound: lower_bound,
		upper_bound: null,
		index_position: 1,
		key_type: "i64",
		limit: 100,
		reverse: false,
		show_payer: false
	  });
      if (!votersInfo.rows.length) {
        console.log('[daemons startVotersDaemon] No voters.'.red);
        return false;
      }

      more = votersInfo.more;
      lower_bound = votersInfo.rows.slice(-1).pop()['owner'];

      if (votersInfo.more) {
        votersInfo.rows.pop();
      }
      voters = voters.concat(votersInfo.rows);
    } while (more);

    VOTERS = voters;
    VOTEDBY = {};
    VOTERS.forEach(getVotedBy);
    console.log('[daemons startVotersDaemon] LOADED VOTERS:'.yellow, VOTERS.length);
  } catch (e) {
    console.log('[daemons startVotersDaemon] CATCH:'.red, e.message);
  }
};

export const getVoters = (id) => {
	return VOTERS;
};

export const getVoterInfo = (id) => {
	let voter = VOTERS.filter(item => {
		return item.owner === id;
	});
	if (voter.length) {
		voter[0].votedBy = VOTEDBY[voter[0].owner] ? VOTEDBY[voter[0].owner] : [];
	}
	return voter;
};