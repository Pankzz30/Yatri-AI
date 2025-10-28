import React, { useState } from 'react';
import { Box, Tabs, Tab, Container, Button } from '@mui/material';
import { Save, ArrowBack } from '@mui/icons-material';
import ItineraryDisplay from './ItineraryDisplay';
import FlightDashboard from './FlightDashboard';
import TrainDashboard from './TrainDashboard';
import CabDashboard from './CabDashboard';

const DashboardLayout = ({ itinerary, onBack, onSaveTrip }) => {
    const [activeTab, setActiveTab] = useState(0);

    const handleTabChange = (event, newValue) => {
        setActiveTab(newValue);
    };

    const renderTabContent = () => {
        switch (activeTab) {
            case 0:
                return <ItineraryDisplay itinerary={itinerary} />;
            case 1:
                return <FlightDashboard flights={itinerary.transport_suggestions?.flights || []} />;
            case 2:
                return <TrainDashboard 
                    trains={itinerary.transport_suggestions?.trains || []} 
                    source={itinerary.source}
                    destination={itinerary.destination}
                />;
            case 3:
                return <CabDashboard cabs={itinerary.transport_suggestions?.cabs || []} />;
            default:
                return <ItineraryDisplay itinerary={itinerary} />;
        }
    };

    return (
        <Container maxWidth="lg">
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Button startIcon={<ArrowBack />} onClick={onBack}>
                    Back to Search
                </Button>
                <Button variant="contained" startIcon={<Save />} onClick={onSaveTrip}>
                    Save Trip
                </Button>
            </Box>

            <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
                <Tabs value={activeTab} onChange={handleTabChange}>
                    <Tab label="Itinerary" />
                    <Tab label="Flights" />
                    <Tab label="Trains" />
                    <Tab label="Cars/Cabs" />
                </Tabs>
            </Box>

            {renderTabContent()}
        </Container>
    );
};

export default DashboardLayout;