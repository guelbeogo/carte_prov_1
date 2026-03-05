var wms_layers = [];


        var lyr_GoogleHybrid_0 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_PROVINCE_1 = new ol.format.GeoJSON();
var features_PROVINCE_1 = format_PROVINCE_1.readFeatures(json_PROVINCE_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PROVINCE_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PROVINCE_1.addFeatures(features_PROVINCE_1);
var lyr_PROVINCE_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PROVINCE_1, 
                style: style_PROVINCE_1,
                popuplayertitle: 'PROVINCE',
                interactive: true,
    title: 'PROVINCE<br />\
    <img src="styles/legend/PROVINCE_1_0.png" /> 40766 - 220992<br />\
    <img src="styles/legend/PROVINCE_1_1.png" /> 220992 - 401217<br />\
    <img src="styles/legend/PROVINCE_1_2.png" /> 401217 - 581443<br />\
    <img src="styles/legend/PROVINCE_1_3.png" /> 581443 - 761668<br />\
    <img src="styles/legend/PROVINCE_1_4.png" /> 761668 - 941894<br />' });

lyr_GoogleHybrid_0.setVisible(true);lyr_PROVINCE_1.setVisible(true);
var layersList = [lyr_GoogleHybrid_0,lyr_PROVINCE_1];
lyr_PROVINCE_1.set('fieldAliases', {'COUNTRY': 'COUNTRY', 'NAME_2': 'NAME_2', 'PO_06_COUN': 'PO_06_COUN', 'PO_06_POP1': 'PO_06_POP1', });
lyr_PROVINCE_1.set('fieldImages', {'COUNTRY': 'TextEdit', 'NAME_2': 'TextEdit', 'PO_06_COUN': 'TextEdit', 'PO_06_POP1': 'TextEdit', });
lyr_PROVINCE_1.set('fieldLabels', {'COUNTRY': 'no label', 'NAME_2': 'no label', 'PO_06_COUN': 'no label', 'PO_06_POP1': 'no label', });
lyr_PROVINCE_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});