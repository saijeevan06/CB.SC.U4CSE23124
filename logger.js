import axios from "axios"

function Log(stack,level,packageName,message) {
    axios.post("http://20.207.122.201/evaluation-service/logs",{
        stack:stack,
        level:level,
        package:packageName,
        message:message
    }, {
        headers : {
            Authorization : "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJtYWthbXNhaWplZXZhbjA2QGdtYWlsLmNvbSIsImV4cCI6MTc3ODA2NDM2OSwiaWF0IjoxNzc4MDYzNDY5LCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiYWYyZmMyZjgtNDhmMS00ZWM1LWFhMzctYjJhY2ZkMzdhMDljIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoibS5zYWkgamVldmFuIiwic3ViIjoiY2NlN2MwYjAtNjgzMi00Y2JhLTkxZjctYWVlYTdhMWQ5ODQ0In0sImVtYWlsIjoibWFrYW1zYWlqZWV2YW4wNkBnbWFpbC5jb20iLCJuYW1lIjoibS5zYWkgamVldmFuIiwicm9sbE5vIjoiY2Iuc2MudTRjc2UyMzEyNCIsImFjY2Vzc0NvZGUiOiJQVEJNbVEiLCJjbGllbnRJRCI6ImNjZTdjMGIwLTY4MzItNGNiYS05MWY3LWFlZWE3YTFkOTg0NCIsImNsaWVudFNlY3JldCI6InJtWE5Edk55TUNyenVFSngifQ.fmWGg2mXLeeG4QkOeQohw6sBlkdxBsIlwm-odl_iKjI"
        }
    }
    ).then(function() {
        console.log("Log sent successfully");
    }).catch(function(error) {
        console.log(error.response.data);
    });
}
export default Log;