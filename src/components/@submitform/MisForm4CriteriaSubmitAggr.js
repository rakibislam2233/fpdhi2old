import React, { Component } from "react";
import { connect } from "react-redux";
import _ from "underscore";
import {
  Row,
  Col,
  Select,
  Radio,
  Button,
  Form,
  DatePicker,
  BackTop,
} from "antd";
import { Spin, Icon } from "antd";
import { fetchUpazilaByUser } from "../../store/actions/getgeo.action";
import {
  fetchUserOrgUnits,
  fetchUserDataViewZilla,
  fetchMis2DataSet,
  fetchMis3DataSet,
  addMIS4DataSet,
  setReportHeader,
} from "../../store/actions/misform.action";
import {
  rejectSpecificWord,
  orgUnitDataSets,
  replaceOrgUnitId,
  mergeByProperty,
} from "../../@utils/Utils";
import {
  makeMis4TableFormatAggr,
  getResult,
} from "../../@utils/DataSerializer";
import Mis4ReportTableAggr from "../@content/mis4table/Mis4ReportTableAggr";
import PrintBtn from "../@content/PrintBtnAggr";

const Option = Select.Option;
const { MonthPicker } = DatePicker;
const FormItem = Form.Item;
const antIcon = <Icon type="loading" style={{ fontSize: 24 }} spin />;

class MisForm4CriteriaSubmitAggr extends Component {
  constructor(props) {
    super(props);
    this.props.fetchUpazilaByUser();
  }

  handleSubmit = (e) => {
    e.preventDefault();
    this.props.form.validateFields((err, fieldsValue) => {
      if (!err) {
        var period = fieldsValue["monthpicker"].format("YYYYMM"),
          orgUnitId = fieldsValue["upazila"];
        this.props.fetchUserOrgUnits(orgUnitId).then(() => {
          var orgUnitDataSetList = orgUnitDataSets(this.props.userOrgUnits);
          Promise.all([
            this.props.fetchUserDataViewZilla(
              getResult(orgUnitDataSetList.mis2, "displayName", "Union")[0].id
            ),
            this.props.fetchMis2DataSet(orgUnitDataSetList.mis2, period),
            this.props.fetchMis3DataSet(orgUnitDataSetList.mis3, period),
          ]).then(() => {
            var mis2ByOrgUnit = _.groupBy(this.props.mis2reportdata, "orgUnit");
            var mis3ByOrgUnit = _.groupBy(this.props.mis3reportdata, "orgUnit");
            console.log(orgUnitDataSetList, mis3ByOrgUnit);
            var mis3OrgUnit = _.pluck(orgUnitDataSetList.mis3, "id");
            _.map(orgUnitDataSetList.mis2, (d) => {
              var unionId = d.id;
              //ADDING THOSE UNION WHOSE DATA has NOT been ENTERED YET
              if (!_.has(mis2ByOrgUnit, unionId)) {
                mis2ByOrgUnit[unionId] = [];
              }
              //MERGING WITH THOSE UNION WHO COMPLETES BOTH MIS2, MIS3
              if (_.contains(mis3OrgUnit, unionId)) {
                mis2ByOrgUnit[unionId].push(mis3ByOrgUnit[d.id]);
                mis2ByOrgUnit[unionId] = _.flatten(mis2ByOrgUnit[unionId]);
              }
              //MERGING WITH CHILDREN - FWC,UH&FWC(GOV) WITH UNION
              else {
                var children = _.pluck(d.children, "id");
                var mergedId = _.intersection(mis3OrgUnit, children);
                // console.log(children, mergedId, orgUnitDataSetList);

                if (mergedId.length) {
                  _.map(mergedId, (d) => {
                    var _others = _.findWhere(orgUnitDataSetList.mis3, {
                      id: d,
                    }); //Except NGOS and MultiSectoral

                    if (
                      !_others.displayName.endsWith("(NGO)") &&
                      !_others.displayName.endsWith("(Multi-Sectoral)")
                    ) {
                      if (_.has(mis2ByOrgUnit, unionId)) {
                        mis2ByOrgUnit[unionId].push(mis3ByOrgUnit[d]);
                      } else {
                        mis2ByOrgUnit[unionId] = mis3ByOrgUnit[d];
                      }

                      mis2ByOrgUnit[unionId] = _.flatten(
                        mis2ByOrgUnit[unionId]
                      );
                    }
                    //CHECK NGOS,MULTISECTORAL
                    if (
                      _others.displayName.endsWith("(NGO)") ||
                      _others.displayName.endsWith("(Multi-Sectoral)")
                    ) {
                      if (_.has(mis2ByOrgUnit, _others.id)) {
                        console.log(
                          "(NGO)HAS",
                          mis2ByOrgUnit,
                          mis3ByOrgUnit[_others.id]
                        );
                        // mis2ByOrgUnit[_others.id].push(mis3ByOrgUnit[_others.id]);
                      } else {
                        console.log(
                          "(NGO)NOTHAS",
                          mis2ByOrgUnit,
                          mis3ByOrgUnit[_others.id]
                        );
                        mis2ByOrgUnit[_others.id] = mis3ByOrgUnit[_others.id];
                      }

                      mis2ByOrgUnit[_others.id] = _.flatten(
                        mis2ByOrgUnit[_others.id]
                      );
                    }
                    //c236
                    var unionFacility = _.findWhere(orgUnitDataSetList.mis3, {
                      id: d,
                    }); //UH&FWC

                    if (
                      unionFacility.displayName.endsWith("(UH&FWC)") ||
                      unionFacility.displayName.endsWith("(FWC)") ||
                      unionFacility.displayName.endsWith("(UHC)")
                    ) {
                      var cElement236 = _.findWhere(mis3ByOrgUnit[d], {
                        dataElement: "RASKJrsiQeD",
                        categoryOptionCombo: "y8qayP3216s",
                      }); //-c236

                      if (!_.isUndefined(cElement236)) {
                        mis2ByOrgUnit[unionId].push({
                          dataElement: "RASKJrsiQeD",
                          categoryOptionCombo: "y8qayP3216s-c236",
                          attributeOptionCombo:
                            cElement236.attributeOptionCombo,
                          value: cElement236.value,
                          period: cElement236.period,
                          orgUnit: cElement236.orgUnit,
                        });
                      }
                    }
                    //c237, c238, c239
                    if (unionFacility.displayName.endsWith("(MCWC)")) {
                      var cElement237 = _.findWhere(mis3ByOrgUnit[d], {
                        dataElement: "RASKJrsiQeD",
                        categoryOptionCombo: "y8qayP3216s",
                      }); //-c237
                      var cElement238 = _.findWhere(mis3ByOrgUnit[d], {
                        dataElement: "qOAT1tBQQag",
                        categoryOptionCombo: "y8qayP3216s",
                      }); //-c238
                      var cElement239 = _.findWhere(mis3ByOrgUnit[d], {
                        dataElement: "mJO7Kby4sae",
                        categoryOptionCombo: "y8qayP3216s",
                      }); //-c239

                      if (!_.isUndefined(cElement237)) {
                        mis2ByOrgUnit[unionId].push({
                          dataElement: "RASKJrsiQeD",
                          categoryOptionCombo: "y8qayP3216s-c237",
                          attributeOptionCombo:
                            cElement237.attributeOptionCombo,
                          value: cElement237.value,
                          period: cElement237.period,
                          orgUnit: cElement237.orgUnit,
                        });
                      }
                      if (!_.isUndefined(cElement238)) {
                        mis2ByOrgUnit[unionId].push({
                          dataElement: "qOAT1tBQQag",
                          categoryOptionCombo: "y8qayP3216s-c238",
                          attributeOptionCombo:
                            cElement238.attributeOptionCombo,
                          value: cElement238.value,
                          period: cElement238.period,
                          orgUnit: cElement238.orgUnit,
                        });
                      }
                      if (!_.isUndefined(cElement239)) {
                        mis2ByOrgUnit[unionId].push({
                          dataElement: "mJO7Kby4sae",
                          categoryOptionCombo: "y8qayP3216s-c239",
                          attributeOptionCombo:
                            cElement239.attributeOptionCombo,
                          value: cElement239.value,
                          period: cElement239.period,
                          orgUnit: cElement239.orgUnit,
                        });
                      }
                    }
                  });
                }
              }
            });
            var mergeOrgList = mergeByProperty(
              orgUnitDataSetList.mis2,
              orgUnitDataSetList.mis3,
              "id"
            );

            var mis2ByOrgUnit = replaceOrgUnitId(mis2ByOrgUnit, mergeOrgList);

            var dataSet = makeMis4TableFormatAggr(mis2ByOrgUnit);
            this.props.addMIS4DataSet(dataSet);
            this.props.setReportHeader(
              this.props.zilla,
              this.props.upazila,
              fieldsValue["monthpicker"].format("MMMM-YYYY")
            );
          });
        });
      }
    });
  };

  render() {
    const { getFieldDecorator } = this.props.form;
    return (
      <div>
        <div className="criteria-holder">
          <Row type="flex" justify="center">
            <Form layout="inline" onSubmit={this.handleSubmit}>
              <FormItem label="উপজেলা">
                {getFieldDecorator("upazila", {
                  rules: [
                    { required: true, message: "Please input your Upazila!" },
                  ],
                })(
                  <Select
                    size="large"
                    onChange={this.handleChangeZilla}
                    style={{ width: 200 }}
                  >
                    {this.props.upazila.map((e, i) => (
                      <Option key={e.id}>
                        {rejectSpecificWord(e.displayName, "upazila")}
                      </Option>
                    ))}
                  </Select>
                )}
              </FormItem>
              <FormItem label="মাস">
                {getFieldDecorator("monthpicker", {
                  rules: [
                    { required: true, message: "Please input your Month!" },
                  ],
                })(<MonthPicker size="large" format="MMMM-YYYY" />)}
              </FormItem>
              <FormItem>
                {/* <Spin spinning={this.loader} indicator={antIcon} /> */}
              </FormItem>
              <FormItem>
                <Button type="primary" htmlType="submit">
                  View
                </Button>
              </FormItem>
            </Form>
            <PrintBtn></PrintBtn>
          </Row>
        </div>
        <hr />
        <Mis4ReportTableAggr
          month={this.props.period}
          zilla={this.props.zilla}
          upazila={this.props.upazila}
          data={this.props.mis4FinalDataAggr}
        ></Mis4ReportTableAggr>

        <BackTop />
      </div>
    );
  }
}

const WrappedMisForm5CriteriaSubmit = Form.create()(MisForm4CriteriaSubmitAggr);

function mapStateToProps(state) {
  return {
    zilla: state.misform4aggr.userDataViewZilla,
    upazila: state.getgeo.userUpazila,
    period: state.misform4aggr.month,
    userOrgUnits: state.misform4aggr.userOrgUnits,
    mis2reportdata: state.misform4aggr.mis2reportdata,
    mis3reportdata: state.misform4aggr.mis3reportdata,
    mis4FinalDataAggr: state.misform4aggr.mis4FinalDataAggr,
  };
}

export default connect(mapStateToProps, {
  fetchUpazilaByUser,
  fetchUserDataViewZilla,
  fetchUserOrgUnits,
  fetchMis2DataSet,
  fetchMis3DataSet,
  addMIS4DataSet,
  setReportHeader,
})(WrappedMisForm5CriteriaSubmit);
