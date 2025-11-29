import React, { Component } from 'react';
import { connect } from 'react-redux';
import { Button } from 'antd';
import _ from 'underscore';
import PrintIframe from './PrintIframe';
import { setIframeContent, resetIframeContent } from '../../store/actions/misform.action';

function mapStateToProps(state) {
    return {        
        iframeContent: state.misform4aggr.printcontent,
        header: state.misform4aggr.header
    };
}

class PrintBtn extends Component {
    exportToPdf = (e) => {
        e.preventDefault();
        // Landscape export, 2×4 inches
        var head = document.head;
        var report_header = document.getElementsByClassName('report-header')[0];
        var c = document.querySelector('.ant-tabs-tabpane.ant-tabs-tabpane-active .mistables');
        var ts = document.querySelectorAll('.ant-tabs-tabpane.ant-tabs-tabpane-active .mistables');
        // console.log(typeof(ts));
        var _ts = "";
        _.map(ts,(elem)=>{
            _ts+= report_header.innerHTML + elem.innerHTML;
        });

        this.props.setIframeContent(head,_ts).then((e)=>{
            setTimeout(() => {
                console.log("Iframe Reset");
                this.props.resetIframeContent();
            }, 1000);
        });
        console.log("export to pdf click happened");
        // this.props.resetIframeContent();
        // var pdf = new jsPDF("landscape", "pt", "a3");
        // pdf.fromHTML(content);
        // pdf.output('dataurlnewwindow');
        // pdf.save("_______.pdf");
        // console.log(content);
        // html2canvas(content).then((canvas) => {
        //     const imgData = canvas.toDataURL('image/png');
        //     console.log(imgData);
        // const pdf = new jsPDF("landscape", "pt", "a3");
        // pdf.addImage(imgData, 'JPEG', 0, 0);
        // pdf.output('dataurlnewwindow');
        // pdf.save("_______.pdf");
        // });
    }
    
    render() {
        return (
            <div>
                <Button className="ex-btn" type="submit" onClick={this.exportToPdf}>Download PDF</Button>
                {this.props.iframeContent && <PrintIframe header={this.props.header} content={this.props.iframeContent}></PrintIframe>}
            </div>
        );
    }
}

export default connect(
    mapStateToProps, {setIframeContent, resetIframeContent}
)(PrintBtn);