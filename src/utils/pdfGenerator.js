import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export const generateItineraryPDF = (itinerary) => {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    let yPos = 20;

    // Header
    doc.setFillColor(230, 57, 70);
    doc.rect(0, 0, pageWidth, 40, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(24);
    doc.setFont(undefined, 'bold');
    doc.text('Yatri AI - Travel Itinerary', pageWidth / 2, 25, { align: 'center' });

    // Trip Details
    yPos = 50;
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(18);
    doc.setFont(undefined, 'bold');
    const source = itinerary.trip_details?.source || itinerary.source;
    const destination = itinerary.trip_details?.destination || itinerary.destination;
    doc.text(`${source} → ${destination}`, 20, yPos);

    yPos += 10;
    doc.setFontSize(11);
    doc.setFont(undefined, 'normal');
    const summary = itinerary.trip_details?.summary || itinerary.summary;
    if (summary) {
        const splitSummary = doc.splitTextToSize(summary, pageWidth - 40);
        doc.text(splitSummary, 20, yPos);
        yPos += splitSummary.length * 5 + 10;
    }

    // Weather Forecast
    if (itinerary.destination_weather) {
        doc.setFontSize(14);
        doc.setFont(undefined, 'bold');
        doc.setTextColor(230, 57, 70);
        doc.text('Weather Forecast', 20, yPos);
        yPos += 8;

        const weatherData = itinerary.destination_weather.map(w => [
            w.day,
            `${w.temp_celsius}°C`,
            w.condition
        ]);

        autoTable(doc, {
            startY: yPos,
            head: [['Day', 'Temperature', 'Condition']],
            body: weatherData,
            theme: 'grid',
            headStyles: { fillColor: [230, 57, 70] },
            margin: { left: 20, right: 20 }
        });

        yPos = doc.lastAutoTable.finalY + 15;
    }

    // Attractions
    if (itinerary.attractions && yPos < 250) {
        doc.setFontSize(14);
        doc.setFont(undefined, 'bold');
        doc.setTextColor(230, 57, 70);
        doc.text('Top Attractions', 20, yPos);
        yPos += 8;

        itinerary.attractions.forEach((attraction, index) => {
            if (yPos > 270) {
                doc.addPage();
                yPos = 20;
            }
            doc.setFontSize(11);
            doc.setFont(undefined, 'bold');
            doc.setTextColor(0, 0, 0);
            doc.text(`${index + 1}. ${attraction.name || attraction}`, 25, yPos);
            yPos += 6;
            
            if (attraction.description) {
                doc.setFont(undefined, 'normal');
                doc.setFontSize(10);
                const splitDesc = doc.splitTextToSize(attraction.description, pageWidth - 50);
                doc.text(splitDesc, 25, yPos);
                yPos += splitDesc.length * 5 + 5;
            }
        });
        yPos += 5;
    }

    // Day-by-Day Itinerary
    if (itinerary.detailed_itinerary) {
        if (yPos > 250) {
            doc.addPage();
            yPos = 20;
        }

        doc.setFontSize(14);
        doc.setFont(undefined, 'bold');
        doc.setTextColor(230, 57, 70);
        doc.text('Day-by-Day Itinerary', 20, yPos);
        yPos += 10;

        itinerary.detailed_itinerary.forEach((day) => {
            if (yPos > 260) {
                doc.addPage();
                yPos = 20;
            }

            doc.setFontSize(12);
            doc.setFont(undefined, 'bold');
            doc.setTextColor(0, 0, 0);
            doc.text(`Day ${day.day}: ${day.title}`, 20, yPos);
            yPos += 8;

            if (day.activities) {
                doc.setFontSize(10);
                doc.setFont(undefined, 'normal');
                day.activities.forEach((activity) => {
                    if (yPos > 280) {
                        doc.addPage();
                        yPos = 20;
                    }
                    const splitActivity = doc.splitTextToSize(`• ${activity}`, pageWidth - 50);
                    doc.text(splitActivity, 25, yPos);
                    yPos += splitActivity.length * 5 + 2;
                });
            }
            yPos += 5;
        });
    }

    // Transport Options
    if (itinerary.transport_suggestions) {
        doc.addPage();
        yPos = 20;
        doc.setFontSize(14);
        doc.setFont(undefined, 'bold');
        doc.setTextColor(230, 57, 70);
        doc.text('Transportation Options', 20, yPos);
        yPos += 10;

        // Flights
        if (itinerary.transport_suggestions.flights?.length > 0) {
            doc.setFontSize(12);
            doc.setTextColor(0, 0, 0);
            doc.text('Flights', 20, yPos);
            yPos += 6;

            const flightData = itinerary.transport_suggestions.flights.map(f => [
                f.airline,
                f.flight_number,
                f.departure_time,
                f.arrival_time,
                f.price_estimate
            ]);

            autoTable(doc, {
                startY: yPos,
                head: [['Airline', 'Flight', 'Departure', 'Arrival', 'Price']],
                body: flightData,
                theme: 'grid',
                headStyles: { fillColor: [230, 57, 70] },
                margin: { left: 20, right: 20 }
            });

            yPos = doc.lastAutoTable.finalY + 10;
        }

        // Trains
        if (itinerary.transport_suggestions.trains?.length > 0) {
            doc.setFontSize(12);
            doc.text('Trains', 20, yPos);
            yPos += 6;

            const trainData = itinerary.transport_suggestions.trains.map(t => [
                t.train_name,
                t.train_number,
                t.departure_time,
                t.arrival_time,
                t.classes?.join(', ') || 'N/A'
            ]);

            autoTable(doc, {
                startY: yPos,
                head: [['Train', 'Number', 'Departure', 'Arrival', 'Classes']],
                body: trainData,
                theme: 'grid',
                headStyles: { fillColor: [230, 57, 70] },
                margin: { left: 20, right: 20 }
            });
        }
    }

    // Footer
    const totalPages = doc.internal.pages.length - 1;
    for (let i = 1; i <= totalPages; i++) {
        doc.setPage(i);
        doc.setFontSize(9);
        doc.setTextColor(128, 128, 128);
        doc.text(`Generated by Yatri AI | Page ${i} of ${totalPages}`, pageWidth / 2, doc.internal.pageSize.getHeight() - 10, { align: 'center' });
    }

    // Save PDF
    const fileName = `Yatri_AI_${source}_to_${destination}_${new Date().toISOString().split('T')[0]}.pdf`;
    doc.save(fileName);
};
