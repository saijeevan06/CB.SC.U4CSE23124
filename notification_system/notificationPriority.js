import axios from "axios";
import Log from "../logger.js";

const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJtYWthbXNhaWplZXZhbjA2QGdtYWlsLmNvbSIsImV4cCI6MTc3ODA2NDM2OSwiaWF0IjoxNzc4MDYzNDY5LCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiYWYyZmMyZjgtNDhmMS00ZWM1LWFhMzctYjJhY2ZkMzdhMDljIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoibS5zYWkgamVldmFuIiwic3ViIjoiY2NlN2MwYjAtNjgzMi00Y2JhLTkxZjctYWVlYTdhMWQ5ODQ0In0sImVtYWlsIjoibWFrYW1zYWlqZWV2YW4wNkBnbWFpbC5jb20iLCJuYW1lIjoibS5zYWkgamVldmFuIiwicm9sbE5vIjoiY2Iuc2MudTRjc2UyMzEyNCIsImFjY2Vzc0NvZGUiOiJQVEJNbVEiLCJjbGllbnRJRCI6ImNjZTdjMGIwLTY4MzItNGNiYS05MWY3LWFlZWE3YTFkOTg0NCIsImNsaWVudFNlY3JldCI6InJtWE5Edk55TUNyenVFSngifQ.fmWGg2mXLeeG4QkOeQohw6sBlkdxBsIlwm-odl_iKjI";

async function getTopNotifications() {

    try {

        Log(
            "backend",
            "info",
            "handler",
            "Fetching notifications"
        );

        const response = await axios.get(
            "http://20.207.122.201/evaluation-service/notifications",
            {
                headers : {
                    Authorization : `Bearer ${token}`
                }
            }
        ); 

        const notifications =
        response.data.notifications;

        const priorityWeights = {

            Placement : 3,

            Result : 2,

            Event : 1
        };

        notifications.sort(function(a,b) {

            const weightA =
            priorityWeights[a.Type];

            const weightB =
            priorityWeights[b.Type];

            if(weightA !== weightB) {

                return weightB - weightA;
            }

            return (
                new Date(b.Timestamp)
                -
                new Date(a.Timestamp)
            );
        });

        const top10Notifications =
        notifications.slice(0,10);

        Log(
            "backend",
            "info",
            "service",
            "Top 10 notifications generated"
        );

        console.log(top10Notifications);
    }

    catch(error) {

        Log(
            "backend",
            "error",
            "handler",
            "Notification processing failed"
        );

        console.log(error.message);
    }
}

getTopNotifications();