export type VenueKey = "clt" | "ekm";

export const LOCATION_PARAM = "location";

export type Venue = {
  name: string;
  label: string;
  venueName: string;
  address: string;
  date: string;
  time: string;
  mapEmbedUrl: string;
  directionsUrl: string;
};

export const VENUES: Record<VenueKey, Venue> = {
  clt: {
    name: "Groom's Reception",
    label: "Kozhikode",
    venueName: "Snehanjali Community Hall",
    address: "Kallai Rd, Near Jayalakshmi, Palayam, Kozhikode",
    date: "May 10",
    time: "5:30 PM to 9:30 PM",
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3913.229467683385!2d75.78230127532382!3d11.24452305038458!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba6596b21869439%3A0x743fc19220e9b857!2sSnehanjali%20Community%20Hall!5e0!3m2!1sen!2sin!4v1769963053485!5m2!1sen!2sin",
    directionsUrl: "https://maps.app.goo.gl/BJ9aS5mpaw4t5XUN9",
  },
  ekm: {
    name: "Bride's Reception",
    label: "Angamaly",
    venueName: "Rainbow Auditorium",
    address: "Elavoor Rd, Elavoor, Angamaly",
    date: "May 11",
    time: "6:00 PM to 10:00 PM",
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3926.68023948068!2d76.3355183813965!3d10.206561203171463!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b0804446aaf8a5d%3A0xf4e1668faa69df06!2sRainbow%20Auditorium!5e0!3m2!1sen!2sin!4v1769963035901!5m2!1sen!2sin",
    directionsUrl: "https://maps.app.goo.gl/CF8BkzX6CBGeJCDq6",
  },
};
