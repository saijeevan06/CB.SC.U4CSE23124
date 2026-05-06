import express from "express";
import axios from "axios";
import Log from "../logger.js";

const router = express.Router();

const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJtYWthbXNhaWplZXZhbjA2QGdtYWlsLmNvbSIsImV4cCI6MTc3ODA2NDM2OSwiaWF0IjoxNzc4MDYzNDY5LCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiYWYyZmMyZjgtNDhmMS00ZWM1LWFhMzctYjJhY2ZkMzdhMDljIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoibS5zYWkgamVldmFuIiwic3ViIjoiY2NlN2MwYjAtNjgzMi00Y2JhLTkxZjctYWVlYTdhMWQ5ODQ0In0sImVtYWlsIjoibWFrYW1zYWlqZWV2YW4wNkBnbWFpbC5jb20iLCJuYW1lIjoibS5zYWkgamVldmFuIiwicm9sbE5vIjoiY2Iuc2MudTRjc2UyMzEyNCIsImFjY2Vzc0NvZGUiOiJQVEJNbVEiLCJjbGllbnRJRCI6ImNjZTdjMGIwLTY4MzItNGNiYS05MWY3LWFlZWE3YTFkOTg0NCIsImNsaWVudFNlY3JldCI6InJtWE5Edk55TUNyenVFSngifQ.fmWGg2mXLeeG4QkOeQohw6sBlkdxBsIlwm-odl_iKjI";

router.get("/schedule", async function(req, res) {

    try {

        Log(
            "backend",
            "info",
            "handler",
            "Fetching depot details"
        );

        const depotResponse = await axios.get(
            "http://20.207.122.201/evaluation-service/depots",
            {
                headers : {
                    Authorization : `Bearer ${token}`
                }
            }
        );

        Log(
            "backend",
            "info",
            "handler",
            "Fetching vehicle details"
        );

        const vehicleResponse = await axios.get(
            "http://20.207.122.201/evaluation-service/vehicles",
            {
                headers : {
                    Authorization : `Bearer ${token}`
                }
            }
        );

        const depots = depotResponse.data.depots;
        const vehicles = vehicleResponse.data.vehicles;

        let finalResult = [];

        for(let i=0 ; i<depots.length ; i++) {

            const currentDepot = depots[i];

            const maxHours = currentDepot.MechanicHours;

            let usedHours = 0;

            let totalScore = 0;

            let selectedVehicles = [];

            const sortedVehicles = vehicles.sort(function(a,b) {

                return b.PriorityScore - a.PriorityScore;
            });

            for(let j=0 ; j<sortedVehicles.length ; j++) {

                const vehicle = sortedVehicles[j];

                if(
                    usedHours + vehicle.EstimatedRepairTime
                    <=
                    maxHours
                ) {

                    selectedVehicles.push(vehicle);

                    usedHours =
                    usedHours + vehicle.EstimatedRepairTime;

                    totalScore =
                    totalScore + vehicle.PriorityScore;
                }
            }

            finalResult.push({

                DepotID : currentDepot.ID,

                MechanicHours : maxHours,

                UsedHours : usedHours,

                TotalPriorityScore : totalScore,

                SelectedVehicles : selectedVehicles
            });

            Log(
                "backend",
                "info",
                "service",
                `Schedule created for depot ${currentDepot.ID}`
            );
        }

        res.status(200).json(finalResult);
    }

    catch(error) {

        Log(
            "backend",
            "error",
            "handler",
            "Vehicle scheduling failed"
        );

        res.status(500).json({
            message : "Internal Server Error"
        });
    }
});

export default router;