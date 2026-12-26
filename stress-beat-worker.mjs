import{beat as a}from"./stress-log.mjs";let t=!1;setInterval(async()=>{if(!t){t=!0;try{await a(Date.now())}finally{t=!1}}},1e3);
