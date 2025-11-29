//PLAIN MIS 4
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
import { getD2uiReference } from "../store/actions/d2ui.ref.action";
import {
  fetchZillas,
  fetchUpazillasByParent,
  fetchUnionsByParent,
  fetchPouroshovasByParent,
  fetchSadarByParent,
  fetchGovByParent,
  fetchNgosByParent,
  fetchMultiSectoralsByParent,
} from "../store/actions/getgeo.action";
import {
  fetchMIS4Data,
  fetchMIS4Indicators,
  fetchMIS4DataNgos,
  fetchMIS4DataMultiSectoral,
  setReportHeader,
  mergeWithMIS4Total,
} from "../store/actions/misform.action";
import Mis4ReportTable from "./@content/mis4table/Mis4ReportTable";
import { rejectSpecificWord } from "../@utils/Utils";
import { dataSetKeyUnion, sumby } from "../@utils/DataSerializer";
import PrintBtn from "./@content/PrintBtn";

const Option = Select.Option;
const { MonthPicker } = DatePicker;
const FormItem = Form.Item;
const antIcon = <Icon type="loading" style={{ fontSize: 24 }} spin />;

class MisFormCriteriaSubmit extends Component {
  constructor(props) {
    super(props);
    this.props.fetchZillas();
  }

  handleChangeZilla = (value) => {
    this.props.fetchUpazillasByParent(value);
  };

  handleSubmit = (e) => {
    e.preventDefault();
    this.props.form.validateFields((err, fieldsValue) => {
      if (!err) {
        var period = fieldsValue["monthpicker"].format("YYYYMM"),
          zilla = _.pluck(
            _.where(this.props.getgeo.zilla, { id: fieldsValue["zilla"] }),
            "name"
          )[0],
          upazila = _.pluck(
            _.where(this.props.getgeo.upazilas, { id: fieldsValue["upazila"] }),
            "name"
          )[0],
          month = fieldsValue["monthpicker"].format("MMMM-YYYY"),
          parentId = fieldsValue["upazila"];
        Promise.all([
          this.props.fetchUnionsByParent(parentId),
          this.props.fetchPouroshovasByParent(parentId),
          this.props.fetchSadarByParent(parentId),
          this.props.fetchGovByParent(parentId),
          this.props.fetchNgosByParent(parentId),
          this.props.fetchMultiSectoralsByParent(parentId),
        ]).then((d) => {
          var unionIds = _.pluck(this.props.getgeo.unions, "id").map((e, l) => {
            return "&orgUnit=" + e;
          });
          var pouroshovaIds = this.props.getgeo.pouroshovas.length
            ? _.pluck(this.props.getgeo.pouroshovas, "id").map((e, l) => {
                return "&orgUnit=" + e;
              })
            : [];
          var sadarIds = this.props.getgeo.sadars.length
            ? _.pluck(this.props.getgeo.sadars, "id").map((e, l) => {
                return "&orgUnit=" + e;
              })
            : [];
          var govIds = this.props.getgeo.govorgs.length
            ? _.pluck(this.props.getgeo.govorgs, "id").map((e, l) => {
                return "&orgUnit=" + e;
              })
            : [];
          console.log(
            "this.props.getgeo.government",
            this.props.getgeo,
            unionIds.length
          );
          unionIds = pouroshovaIds.length
            ? unionIds.concat(pouroshovaIds)
            : unionIds;
          unionIds = sadarIds.length ? unionIds.concat(sadarIds) : unionIds;
          unionIds = govIds.length ? unionIds.concat(govIds) : unionIds;
          console.log(unionIds, pouroshovaIds, unionIds.length);
          var ngosIds = _.pluck(this.props.getgeo.ngos, "id").map((e, l) => {
            return "&orgUnit=" + e;
          });
          var multisectoralIds = _.pluck(
            this.props.getgeo.multisectorals,
            "id"
          ).map((e, l) => {
            return "&orgUnit=" + e;
          });
          //https://stackoverflow.com/questions/30362733/handling-errors-in-promise-all
          Promise.all(
            [
              this.props.fetchMIS4Data(unionIds.join(""), period),
              this.props.fetchMIS4Indicators(unionIds.join(""), period),
              this.props.fetchMIS4DataNgos(ngosIds.join(""), period),
              this.props.fetchMIS4DataMultiSectoral(
                multisectoralIds.join(""),
                period
              ),
            ].map((ps) => {
              return ps.catch((err) => err);
            })
          ).then((msg) => {
            console.log(
              this.props.mis4aggrdatango.length,
              this.props.mis4aggrdatamultisectoral.length
            );

            if (this.props.mis4aggrdatango.length) {
              var a = this.props.mergeWithMIS4Total(this.props.mis4aggrdatango);
              console.log(a);
            }
            if (this.props.mis4aggrdatamultisectoral.length) {
              this.props.mergeWithMIS4Total(
                this.props.mis4aggrdatamultisectoral
              );
            }

            // Upazila level total
            var upazila_total_label =
              process.env.REACT_APP_NAMED_TOTAL.split("|");
            // return
            var upazila_total = _.map(upazila_total_label, (elem) =>
              _.findWhere(this.props.mis4aggr, { orgUnit: elem })
            );
            upazila_total = _.without(upazila_total, undefined);
            var upazila_total_keys = dataSetKeyUnion(upazila_total);
            var upazila_total_sum = sumby(
              upazila_total_keys,
              upazila_total,
              "উপজেলা মোট"
            );
            this.props.mergeWithMIS4Total([upazila_total_sum]);
            this.props.setReportHeader(zilla, upazila, month);
          });

          // Promise.all([this.props.fetchMIS4Data(unionIds.join(""), period), this.props.fetchMIS4DataNgos(ngosIds.join(""), period)
          //     , this.props.fetchMIS4DataMultiSectoral(multisectoralIds.join(""), period)]).then((ps) => {
          //         console.log("then", ps);
          //         //
          //         if (this.props.mis4aggrdatango.length) {
          //             var a = this.props.mergeWithMIS4Total(this.props.mis4aggrdatango);
          //             console.log(a);
          //         }
          //         if (this.props.mis4aggrdatamultisectoral.length) {
          //             this.props.mergeWithMIS4Total(this.props.mis4aggrdatamultisectoral);
          //         }

          //         // Upazila level total
          //         var upazila_total_label = process.env.REACT_APP_NAMED_TOTAL.split("|");
          //         // return
          //         var upazila_total = _.map(upazila_total_label, (elem) => (_.findWhere(this.props.mis4aggr, { orgUnit: elem })));
          //         upazila_total = _.without(upazila_total, undefined);
          //         var upazila_total_keys = dataSetKeyUnion(upazila_total);
          //         var upazila_total_sum = sumby(upazila_total_keys, upazila_total, "উপজেলা মোট");
          //         this.props.mergeWithMIS4Total([upazila_total_sum]);

          //         this.props.setReportHeader(zilla, upazila, month);
          //     }).finally(() => {
          //         console.log("finally");
          //     });
        });
      }
    });
  };

  render() {
    const { getFieldDecorator } = this.props.form;
    return (
      <div className="mis4tbl">
        <div className="criteria-holder">
          <Row type="flex" justify="center">
            <Form layout="inline" onSubmit={this.handleSubmit}>
              <FormItem label="জেলা">
                {getFieldDecorator("zilla", {
                  rules: [
                    { required: true, message: "Please input your Zilla!" },
                  ],
                })(
                  <Select
                    size="large"
                    onChange={this.handleChangeZilla}
                    style={{ width: 200 }}
                  >
                    {this.props.getgeo.zilla.map((e, i) => (
                      <Option key={e.id}>
                        {rejectSpecificWord(e.name, "district")}
                      </Option>
                    ))}
                  </Select>
                )}
              </FormItem>
              <FormItem label="উপজেলা">
                {getFieldDecorator("upazila", {
                  rules: [
                    { required: true, message: "Please input your Upazila!" },
                  ],
                  initialValue: "Please Select",
                })(
                  <Select size="large" style={{ width: 200 }}>
                    {this.props.getgeo.upazilas.map((e, i) => (
                      <Option key={e.id}>
                        {rejectSpecificWord(e.name, "upazila")}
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
                })(<MonthPicker format="MMMM-YYYY" />)}
              </FormItem>
              <FormItem>
                <Spin
                  spinning={this.props.getgeo.loading}
                  indicator={antIcon}
                />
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
        <Mis4ReportTable
          aggrdata={this.props.mis4aggr}
          ngoaggrdata={this.props.mis4aggrdatango}
          multisectoralaggrdata={this.props.mis4aggrdatamultisectoral}
          zilla={this.props.mis4geos.zilla}
          upazila={this.props.mis4geos.upazila}
          month={this.props.mis4geos.month}
        />
        <BackTop />
      </div>
    );
  }
}

const WrappedMisFormCriteriaSubmit = Form.create()(MisFormCriteriaSubmit);

function mapStateToProps(state) {
  return {
    d2ui: state.d2ui,
    getgeo: state.getgeo,
    mis4aggr: state.misform4aggr.mis4aggrdata,
    mis4aggrdatango: state.misform4aggr.mis4aggrdatango,
    mis4aggrdatamultisectoral: state.misform4aggr.mis4aggrdatamultisectoral,
    mis4geos: state.misform4aggr,
  };
}

export default connect(mapStateToProps, {
  getD2uiReference,
  fetchZillas,
  fetchUpazillasByParent,
  fetchUnionsByParent,
  fetchPouroshovasByParent,
  fetchSadarByParent,
  fetchGovByParent,
  fetchNgosByParent,
  fetchMIS4Data,
  fetchMIS4Indicators,
  fetchMIS4DataNgos,
  fetchMIS4DataMultiSectoral,
  mergeWithMIS4Total,
  setReportHeader,
  fetchMultiSectoralsByParent,
})(WrappedMisFormCriteriaSubmit);
