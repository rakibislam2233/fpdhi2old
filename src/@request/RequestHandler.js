import _ from 'underscore';
import axios from 'axios';

class RequestHandler {
    constructor(baseUrl = process.env.REACT_APP_DHIS2_BASE_URL) {
        
        this.baseUrl = baseUrl;
        this.fetchConfig = {
            headers: {
                Authorization: `Basic ${btoa('admin:slj011988#ICDDRB')}`
            }
        };
    }

    makeRequest(endPoint) {
        var url = this.baseUrl + endPoint;
        var d = fetch(url, this.fetchConfig).then((result) => result.json())
            .catch(err => {
                console.log(err);
            });
        return d;
    }

    getZillas(){
        var endPoint = "/api/29/organisationUnits?level=3";
        return this.makeRequest(endPoint).then(d=>d);
    }

    getUpazilas(){
        
    }

    getUnionsByParent() {
        var endPoint = "/api/organisationUnits?filter=parent.id:eq:Zi6P8o5P4Vk&filter=level:eq:5";
        return this.makeRequest(endPoint);
    }

    getMIS4Aggr(unions){
        // console.log(unions);
        var id = _.pluck(unions,'id').map((e,l)=>{
            return "&orgUnit="+e;
        });
        var dataSet = "LDFlbqPCWfG",
            period = "201809";
        var endPoint = "/api/dataValueSets.json?dataSet="+dataSet+"&period="+period+id.join("")+"&orgUnitIdScheme=NAME";
        return this.makeRequest(endPoint);
    }

    getMIS4Report(unionsId){
        var endPoint = "/api/dataValueSets.json?dataSet=LDFlbqPCWfG&period=201801&orgUnit=";
        var reportSet = [];
        var reqPromise = unionsId.map((d,i)=>{
            var modifiedEndPoint = endPoint + d.id;
            return this.makeRequest(modifiedEndPoint).then(r=>({...r,orgName:d.displayName,key:r.orgUnit}));
        });
        return Promise.all(reqPromise).then((d)=>{
            return d;
        });
    }
}

class AxiosHandlerReq{
    
}

export {
    RequestHandler
};