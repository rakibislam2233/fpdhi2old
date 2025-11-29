import _ from 'underscore';

export const sumby = (keys, data, total_label = "সরকারি সংস্থার মোট") => {
    var allKeys = keys;

    var d = data;
    var sums = {};
    var carTotal = [];
    _.each(d, (item) => {
        _.each(allKeys, (k) => {
            if (k != 'orgUnit' || k != 'sl' || k != 'key') {
                var getType = typeof (item[k]);
                if (getType == 'undefined') {} else if (getType == 'string' || getType == 'number') {
                    sums[k] = (sums[k] || 0) + parseFloat(item[k]);
                }
            }
            if (k == 'q9rD1VwwkXb-HllvX50cXC0' && item[k]) {
                carTotal.push(parseFloat(item[k]));
            }
        });
    });
    var cT = getTotalParcetage(carTotal);
    sums.orgUnit = total_label;
    sums.sl = total_label.split(" ").join("-");
    sums["customRowKey"] = total_label.split(" ").join("-");
    sums.key = total_label.split(" ").join("-"); //(Math.random() * (40 - 20) + 20).toFixed(0);
    sums["q9rD1VwwkXb-HllvX50cXC0"] = cT;
    return sums;
};

export const getTotalParcetage = (data) => {
    var t = _.reduce(data, (m, num) => {
        return m + num;
    }, 0);
    return (t / data.length).toFixed(2);
}

export const dataSetKeyUnion = (data) => {
    var d = data;
    var allKeys = [];
    _.each(d, (rows) => {
        var keys = _.keys(rows);
        allKeys.push(keys);
    });
    var allKeysUnion = _.union.apply(_, allKeys);
    return allKeysUnion;
};


export const mis4serializer = (data, enableSum = true, total_label = "সরকারি সংস্থার মোট") => {
    var d = _.groupBy(data, 'orgUnit');
    var a = _.map(d, (v, k) => {
        var obj = {
            "orgUnit": k
        };

        var objKeys = Object.keys(d);
        _.map(objKeys, (elem, index) => {
            if (k == elem) {
                obj["sl"] = ++index;
                obj["customRowKey"] = index;
            }
        });
        _.map(v, (e, i) => {
            var key = e.dataElement + "-" + e.categoryOptionCombo;
            obj[key] = e.value;
            obj["key"] = key + i;
        });
        return obj;
    });
    // Get Sum Value of Unions
    var dataSetKeys = dataSetKeyUnion(a);
    if (enableSum) {
        var sums = sumby(dataSetKeys, a, total_label);
        a.push(sums);
    }
    return a;
};

export const mis5Extractor = (table) => {
    //var data=table.match(p).map(o=>o.replace(p,function(m,$0,$1,$2,$3){ console.log(m,$0,$1,$2,$3); return [$0,$1,$2||0]; }));
    // console.log(table);
    var mis5data = table.map((d, i) => {
        var p = /<span class="val" data-de="(\w+)" data-co="(\w+)">(\w+)?<\/span>/g;
        let mis5str = d.data,
            upazilaName = d.config.params.upazilaName;
        var dataPairs = mis5str.match(p).map(function (o) {
            var a = [];
            o.replace(p, function (m, $0, $1, $2) {
                a = [$0, $1, $2];
            });
            return a;
        });
        // var mis5data = _.map(dataPairs, makemis5AggrData);
        var mis5dataAggrFinal = dataPairs.reduce((p, n) => {
            p[n.slice(0, 2).join('-')] = n[2] || "-";
            return p
        }, {});
        mis5dataAggrFinal["sl"] = ++i;
        mis5dataAggrFinal["orgUnit"] = upazilaName;
        return mis5dataAggrFinal;
    });
    return mis5data;
};

//MIS4 AGGR

export const getResult = (results, keyToFilter, valueEndsWith) => {
    return _.filter(results, (d) => {
        // console.log(d[keyToFilter].endsWith(valueEndsWith), d[keyToFilter].match(/Ward-/g));
        var res = d[keyToFilter].endsWith(valueEndsWith);
        if(res){
            return d[keyToFilter].endsWith(valueEndsWith);
        }
        else{
            d[keyToFilter].match(/Ward-/g);
        }
    });
};

export const onlyGov = (result) => {
    var r = _.filter(result, (v, k) => (!(v.orgUnit.endsWith("(NGO)") || v.orgUnit.endsWith("(Multi-Sectoral)"))));
    // console.log(r);
    return r;
};

export const makeMis4TableFormatAggr = (data) => {
    console.log(data);
    var d = [];
    var i = 1;
    var sortedData = {};
    Object.keys(data).sort().forEach((k)=>{
        sortedData[k] = data[k];
    });
    _.map(sortedData, (v, k) => {
        var dataSet = {};
        dataSet['orgUnit'] = k;
        _.map(v, (value) => {
            if (value !== undefined) {
                var de = value["dataElement"],
                    co = value["categoryOptionCombo"],
                    dv = parseInt(value["value"]);
                // console.log(de,co,dv);
                
                var index = de + "-" + co;
                if(_.has(dataSet, index)){
                    var temp = dataSet[index];
                    dataSet[index] = dv + temp;
                }
                else{
                    dataSet[index] = dv;
                }
                // console.log(dataSet);
            }
        });

        dataSet['sl'] = i;
        dataSet['key'] = i;
        i++;
        d.push(dataSet);
    });
    // d = _.sortBy(d, 'orgUnit');
    console.log(d);
    var govDataSet = onlyGov(d);
    var ngoDataset = getResult(d, "orgUnit", "(NGO)");
    var multiSectoralDataSet = getResult(d, "orgUnit", "(Multi-Sectoral)");
    
    // Get Sum Value of GOV, NGO, MULTI-SECTORAL
    var dataSetKeysAll = dataSetKeyUnion(d);
    var dataSetKeysGov = dataSetKeyUnion(govDataSet);
    var dataSetKeysNgo = dataSetKeyUnion(ngoDataset);
    var dataSetKeysMultiSectoral = dataSetKeyUnion(multiSectoralDataSet);
    // console.log(d, data);
    //Sum
    var sumGov = sumby(dataSetKeysGov, govDataSet, "সরকারি সংস্থার মোট");
    var sumNgo = sumby(dataSetKeysNgo, ngoDataset, "অসরকারি সংস্থার মোট");
    var sumMultiSectoral = sumby(dataSetKeysMultiSectoral, multiSectoralDataSet, "বহুমুখী সংস্থার মোট");
    var sumUpazila = sumby(dataSetKeysAll, d, "উপজেলা মোট");

    //APPENDING 
    govDataSet.push(sumGov);
    govDataSet.push(sumNgo);
    govDataSet.push(sumMultiSectoral);
    govDataSet.push(sumUpazila);

    ngoDataset.push(sumNgo);
    multiSectoralDataSet.push(sumMultiSectoral);

    return {
        govDataSet,
        ngoDataset,
        multiSectoralDataSet
    };
};