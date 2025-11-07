var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_ParkingPoints_7010702697651131758ParkingPoints_1 = new ol.format.GeoJSON();
var features_ParkingPoints_7010702697651131758ParkingPoints_1 = format_ParkingPoints_7010702697651131758ParkingPoints_1.readFeatures(json_ParkingPoints_7010702697651131758ParkingPoints_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ParkingPoints_7010702697651131758ParkingPoints_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ParkingPoints_7010702697651131758ParkingPoints_1.addFeatures(features_ParkingPoints_7010702697651131758ParkingPoints_1);
var lyr_ParkingPoints_7010702697651131758ParkingPoints_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ParkingPoints_7010702697651131758ParkingPoints_1, 
                style: style_ParkingPoints_7010702697651131758ParkingPoints_1,
                popuplayertitle: 'ParkingPoints_-7010702697651131758 — ParkingPoints',
                interactive: true,
                title: '<img src="styles/legend/ParkingPoints_7010702697651131758ParkingPoints_1.png" /> ParkingPoints_-7010702697651131758 — ParkingPoints'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_ParkingPoints_7010702697651131758ParkingPoints_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_ParkingPoints_7010702697651131758ParkingPoints_1];
lyr_ParkingPoints_7010702697651131758ParkingPoints_1.set('fieldAliases', {'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_ParkingPoints_7010702697651131758ParkingPoints_1.set('fieldImages', {'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', });
lyr_ParkingPoints_7010702697651131758ParkingPoints_1.set('fieldLabels', {'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_ParkingPoints_7010702697651131758ParkingPoints_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});