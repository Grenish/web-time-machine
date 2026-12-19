const darpa=['DARPA','https://www.darpa.mil/news/features/arpanet'];
const isoc=['Internet Society','https://www.internetsociety.org/internet/history-internet/brief-history-internet/'];
const nsf=['National Science Foundation','https://www.nsf.gov/impacts/internet'];
const cern=['CERN','https://home.cern/science/computing/the-birth-of-the-web/short-history-web/'];
const itu=['ITU','https://www.itu.int/itu-d/reports/statistics/facts-figures-2026/'];

export const eras = [
  {
    id:'origins', nav:'Origins', years:'1960s–1979', label:'Packets and pioneers', lead:'Researchers find ways to share computers, send messages, and connect different networks.',
    events:[
      ['1965','Research','The packet-switching idea','Donald Davies at Britain’s National Physical Laboratory developed a way to split messages into small packets that could share a network and be put back together at the destination. Other researchers pursued related ideas independently.',['National Physical Laboratory','https://www.npl.co.uk/about-us/history/famous/donald-davies']],
      ['OCT 1969','Infrastructure','ARPANET sends its first message','On October 29, UCLA sent the first message over ARPANET to the Stanford Research Institute. Four hosts were connected by the end of the year. It was one experimental network, not yet the modern Internet.',darpa],
      ['1972','Communication','Email gives people a reason to connect','Network email became an early hit on ARPANET. Instead of just sharing computing resources, people could leave messages for one another on distant machines.',isoc],
      ['1974','Protocol','A protocol for different networks','The first published TCP specification described how hosts on different kinds of networks could communicate. That was the core idea behind an internet: join networks without making them all work the same way.',['IETF RFC 675','https://www.rfc-editor.org/info/rfc675/']],
      ['1977','Infrastructure','A research van goes across three networks','Researchers sent data across a packet-radio network, ARPANET, and a satellite network in one demonstration. It showed what a working network of networks could look like.',['Computer History Museum','https://www.computerhistory.org/revolution/story/375']],
    ],
  },
  {
    id:'foundations', nav:'Foundations', years:'1980–1988', label:'Networks connect', lead:'Shared protocols, domain names, and a research backbone give the growing Internet structure.',
    events:[
      ['JAN 1983','Protocol','ARPANET switches to TCP/IP','ARPANET moved to TCP/IP on January 1. The switch became a landmark because it put a common set of rules for addressing and delivering data into regular operation.',isoc],
      ['NOV 1983','Protocol','DNS gives machines readable names','The first Domain Name System specifications set out a distributed way to map names to addresses. A growing network no longer needed to rely on one centrally maintained list.',['IETF RFC 882','https://www.rfc-editor.org/info/rfc882/']],
      ['1986','Infrastructure','NSFNET connects research institutions','The National Science Foundation launched a backbone that connected researchers and supercomputing centers across the United States. It expanded from those roots into a major part of the early Internet.',nsf],
    ],
  },
  {
    id:'public', nav:'Public Internet', years:'1989–2000', label:'The Internet goes public', lead:'The Web arrives, access expands, and the network steps beyond research.',
    events:[
      ['1989','Protocol','Networks start exchanging routes with BGP','The first specification of Border Gateway Protocol defined how independently managed networks exchange information about the destinations they can reach.',['IETF RFC 1105','https://www.rfc-editor.org/info/rfc1105/']],
      ['1989–1993','Web','CERN invents the World Wide Web','Tim Berners-Lee proposed the Web in 1989 and built the first browser and server by the end of 1990. CERN put the Web software into the public domain in 1993. This was a new way to link and view documents on an Internet that already existed.',cern],
      ['1993','Web','Pictures and text meet in Mosaic','NCSA Mosaic made browsing approachable and displayed images alongside text. The experience helped introduce a wider public to the Web.',['NCSA','https://www.ncsa.illinois.edu/research/project-highlights/ncsa-mosaic/']],
      ['1995','Access','Commercial networks take over the backbone','NSFNET retired its dedicated backbone. Private network operators carried more of the traffic, one step in the shift to the commercial Internet.',nsf],
      ['1995 · INDIA','Access','Public Internet access launches in India','VSNL opened public Internet access in six Indian cities on August 15. It was the beginning of a public service, not the country’s first network connection.',['Telecom Regulatory Authority of India','https://www.trai.gov.in/sites/default/files/2024-11/9SEP1052012.pdf#page=7']],
      ['1999','Access','Wi-Fi makes local access wireless','Wi-Fi brought interoperable wireless networking to homes and offices. It changed how devices joined a network locally; the connection still needed an Internet provider to reach the wider world.',['IEEE','https://standards.ieee.org/beyond-standards/the-evolution-of-wi-fi-technology-and-standards/']],
    ],
  },
  {
    id:'everyday', nav:'Everyday Internet', years:'2001–2009', label:'The Internet moves into daily life', lead:'Always-on access, video, rented computing, and smartphones change what being online means.',
    events:[
      ['EARLY 2000s','Access','Broadband replaces the dial-up ritual','Faster, always-on household connections spread. Going online became less like making a phone call, leaving room for bigger files, streaming media, and services that synced in the background.',['Pew Research Center · U.S. adoption','https://www.pewresearch.org/chart/broadband-vs-dial-up-adoption-over-time/']],
      ['2001','Access','Commercial 3G arrives in Japan','NTT DoCoMo launched its FOMA network in Japan. A faster generation of cellular service made richer mobile Internet use possible before smartphones became widespread.',['ITU','https://www.itu.int/itunews/issue/2001/08/licensing3g.html']],
      ['2005','Culture','YouTube makes video easy to share','A video no longer needed its own website or download instructions. People could upload it, send a link, or embed it elsewhere. The Internet had become a place for everyday broadcasting.',['YouTube','https://blog.youtube/news-and-events/youtube-at-15-my-personal-journey/']],
      ['2006','Infrastructure','Computing becomes something you rent online','Amazon launched S3, letting developers rent storage over the Internet rather than buying hardware up front. It was an early example of cloud infrastructure sold as a service.',['Amazon','https://press.aboutamazon.com/2006/3/amazon-web-services-launches']],
      ['2007','Access','The full Web goes in your pocket','Apple’s iPhone combined a touch screen, wireless Internet and a Web browser. It was not the first Internet-capable phone, but helped reset expectations for browsing on a handset.',['Apple','https://www.apple.com/newsroom/2007/01/09Apple-Reinvents-the-Phone-with-iPhone/']],
    ],
  },
  {
    id:'scale', nav:'Mobile and global', years:'2010–2019', label:'A mobile, global Internet', lead:'Mobile access becomes central, and the network needs more addresses and stronger protections.',
    events:[
      ['2010','Security','The DNS root begins signing its records','DNSSEC added signatures to the root of the Domain Name System. A validating resolver can check that signed DNS records are authentic; the signatures do not encrypt the lookup.',['ICANN','https://www.icann.org/en/blogs/details/changing-the-keys-to-the-domain-name-system-dns-root-zone-9-5-2016-en']],
      ['2012','Protocol','Networks switch on IPv6 for good','World IPv6 Launch brought providers, hardware companies, and sites together to enable IPv6 permanently. Its much larger address space helps the Internet grow alongside IPv4.',['Internet Society','https://www.internetsociety.org/deploy360/ipv6/']],
      ['2015','Security','HTTPS becomes easier to adopt','Let’s Encrypt launched a public beta for free, automated certificates. That helped even small websites offer encrypted connections without buying and manually renewing certificates.',['Let’s Encrypt','https://letsencrypt.org/2015/12/03/entering-public-beta/']],
    ],
  },
  {
    id:'present', nav:'The 2020s', years:'2020–2026', label:'The Internet we live on', lead:'Work and learning depend on the network, while faster protocols and wider access alter its scale.',
    events:[
      ['2020','Society','The pandemic pushes daily life online','Meeting, school, and work moved online for many people during lockdowns. The shift exposed how much access, speed, and affordability differed among households.', ['OECD','https://www.oecd.org/en/publications/keeping-the-internet-up-and-running-in-times-of-crisis_4017c4c9-en.html']],
      ['2021','Access','ITU publishes the global 5G radio specifications','5G networks were already being rolled out when the ITU published the IMT-2020 specifications. The new standards set out interoperable radio technologies for higher capacity and more kinds of mobile connections.',['ITU · IMT-2020','https://www.itu.int/en/ITU-R/study-groups/rsg5/rwp5d/imt-2020/Pages/default.aspx']],
      ['2021–2022','Protocol','QUIC and HTTP/3 change how Web traffic travels','The IETF published QUIC in 2021 and HTTP/3 in 2022. Built over UDP, QUIC offers encrypted transport and avoids making all streams wait when a packet for one stream is lost.',['IETF RFC 9000','https://www.rfc-editor.org/info/rfc9000/'],['IETF RFC 9114','https://www.rfc-editor.org/info/rfc9114/']],
      ['JUL 2026','Infrastructure','A global report highlights undersea cables','An ITU and industry report said submarine cables carry more than 99% of intercontinental data traffic. It called for work to protect and repair the physical links behind the global network.',['ITU · Submarine cable resilience','https://www.itu.int/en/mediacentre/Pages/PR-2026-07-10-Submarine-cable-resilience-report.aspx']],
      ['OCT 2026','Security','The DNS root changes its signing key','On October 11, the DNS root began using a new signing key. The planned rollover is an example of what it takes to maintain the trust system underneath ordinary name lookups.',['IANA','https://www.iana.org/news/2026/root-zone-ksk-rollover-completed-as-planned']],
      ['NOV 2026','Access','6.3 billion people are estimated to be online','The ITU estimated that 76% of the world used the Internet in 2026. About 2 billion people remained offline: a reminder that the history of the Internet is also a history of who can get connected.',itu],
    ],
  },
];
