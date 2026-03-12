// Define the `main` function

const proxyName = "🚀 节点选择";

function main (params) {
    if (!params.proxies) return params;
    overwriteRules (params);
    overwriteProxyGroups (params);
    overwriteDns (params);
    overwriteTunnel (params);
    overwriteHosts (params);

    return params;
}
// 覆写规则
function overwriteRules (params) {
    const customRules = [
      // 在此添加自定义规则，最高优先级。
      // 为了方便区分，可设置 全局代理模式 或 自定义代理组。
      // 示例 1 ：使用 全局代理模式
      // "DOMAIN-SUFFIX,deepseek.com," + proxyName,
      // 示例 2 ：使用 自定义代理组 1
      //"DOMAIN-SUFFIX,gstatic.com, 自定义代理组 1",
      // 示例 3 ：使用 自定义代理组 2
      //"DOMAIN-SUFFIX,googleapis.com, 自定义代理组 2",
      // "DOMAIN-SUFFIX,linux.do, DIRECT",
      // "DOMAIN-SUFFIX,linux.do, "+proxyName,
      
      "DOMAIN-SUFFIX,233boy.com, "+proxyName,
      "DOMAIN-SUFFIX,mihomoparty.com, "+proxyName,
      "DOMAIN-SUFFIX,payssion.com, "+proxyName,
      "DOMAIN-SUFFIX,justmysocks5.net, "+proxyName,
      "DOMAIN-SUFFIX,bwgjms.com, "+proxyName,
      "DOMAIN-SUFFIX,getjms.com, "+proxyName,
      "DOMAIN-SUFFIX,bulianglin.com, "+proxyName,
      "DOMAIN-SUFFIX,vpshub.org, "+proxyName, 
      "DOMAIN-SUFFIX,vpsdeck.com, "+proxyName,  
      "DOMAIN-SUFFIX,cursor.sh, DIRECT",
      "DOMAIN-SUFFIX,88code.org, "+proxyName,
      "DOMAIN-SUFFIX,weyolo.com, "+proxyName,
      "DOMAIN-SUFFIX,ccopilot.org, "+proxyName,
      "DOMAIN-SUFFIX,haidan.video, "+proxyName,
      "DOMAIN-SUFFIX,ourbits.club, "+proxyName,
      "DOMAIN-SUFFIX,bzvm.com, "+proxyName,
      // "DOMAIN-SUFFIX,pterclub.net, "+proxyName,
      "DOMAIN-SUFFIX,pttime.org, "+proxyName,
      "DOMAIN-SUFFIX,elastic.co, "+proxyName,      
      "DOMAIN-SUFFIX,packagist.phpcomposer.com, "+proxyName,

      "DOMAIN-SUFFIX,up-free-imgs.azimiao.com, "+proxyName,
      "DOMAIN-SUFFIX,flyonui.b-cdn.net, "+proxyName,
      "DOMAIN-SUFFIX,flyonui.com, "+proxyName,
      "DOMAIN-SUFFIX,qichiyu.com, "+proxyName,
      "DOMAIN-SUFFIX,kerrynotes.com, "+proxyName,
      "DOMAIN-SUFFIX,star-space.net, "+proxyName,
      "DOMAIN-SUFFIX,docker.com, "+proxyName,
      "DOMAIN-SUFFIX,hysteria.network, "+proxyName,
      "DOMAIN-SUFFIX,lalalayyds.top, "+proxyName,
      "DOMAIN-SUFFIX,echosec.top, "+proxyName,
      "DOMAIN-SUFFIX,nodeseek.com, "+proxyName,
      "DOMAIN-SUFFIX,google-analytics.com, "+proxyName,
      "DOMAIN-SUFFIX,gstatic.com, "+proxyName,
      "DOMAIN-SUFFIX,googleapis.com, "+proxyName,
      "DOMAIN-SUFFIX,googletagmanager.com, "+proxyName,
      "DOMAIN-SUFFIX,googleadservices.com, "+proxyName,
      "DOMAIN-SUFFIX,syndicatedsearch.goog, "+proxyName,
      "DOMAIN-SUFFIX,hostshield.net, "+proxyName,
      "DOMAIN-SUFFIX,metacubex.one, "+proxyName,
    ];


    const baseRules = [
        "RULE-SET,category-ai-!cn,💬 AI 服务",
        "RULE-SET,bilibili,📺 哔哩哔哩",
        "RULE-SET,youtube,📹 油管视频",
        "RULE-SET,google,🔍 谷歌服务",
        "RULE-SET,geolocation-cn,🔒 国内服务",
        "RULE-SET,cn,🔒 国内服务",
        "RULE-SET,github,🐱 Github",
        "RULE-SET,gitlab,🐱 Github",
        "RULE-SET,geolocation-!cn,🌐 非中国",
        "RULE-SET,google-ip,🔍 谷歌服务,no-resolve",
        "RULE-SET,private-ip,🏠 私有网络,no-resolve",
        "RULE-SET,cn-ip,🔒 国内服务,no-resolve",
        "RULE-SET,telegram-ip,📲 电报消息,no-resolve",
        "MATCH,🐟 漏网之鱼",
    ];

    const rules = [
        ...customRules,
        ...baseRules,
    ];

    const ruleProviders = {
        "category-ai-!cn": {
            type: "http",
            format: "mrs",
            behavior: "domain",
            url: "https://gh-proxy.com/https://github.com/MetaCubeX/meta-rules-dat/raw/refs/heads/meta/geo/geosite/category-ai-!cn.mrs",
            path: "./ruleset/category-ai-!cn.mrs",
            interval: 86400,
        },
        bilibili: {
            type: "http",
            format: "mrs",
            behavior: "domain",
            url: "https://gh-proxy.com/https://github.com/MetaCubeX/meta-rules-dat/raw/refs/heads/meta/geo/geosite/bilibili.mrs",
            path: "./ruleset/bilibili.mrs",
            interval: 86400,
        },
        youtube: {
            type: "http",
            format: "mrs",
            behavior: "domain",
            url: "https://gh-proxy.com/https://github.com/MetaCubeX/meta-rules-dat/raw/refs/heads/meta/geo/geosite/youtube.mrs",
            path: "./ruleset/youtube.mrs",
            interval: 86400,
        },
        google: {
            type: "http",
            format: "mrs",
            behavior: "domain",
            url: "https://gh-proxy.com/https://github.com/MetaCubeX/meta-rules-dat/raw/refs/heads/meta/geo/geosite/google.mrs",
            path: "./ruleset/google.mrs",
            interval: 86400,
        },
        "geolocation-cn": {
            type: "http",
            format: "mrs",
            behavior: "domain",
            url: "https://gh-proxy.com/https://github.com/MetaCubeX/meta-rules-dat/raw/refs/heads/meta/geo/geosite/geolocation-cn.mrs",
            path: "./ruleset/geolocation-cn.mrs",
            interval: 86400,
        },
        cn: {
            type: "http",
            format: "mrs",
            behavior: "domain",
            url: "https://gh-proxy.com/https://github.com/MetaCubeX/meta-rules-dat/raw/refs/heads/meta/geo/geosite/cn.mrs",
            path: "./ruleset/cn.mrs",
            interval: 86400,
        },
        github: {
            type: "http",
            format: "mrs",
            behavior: "domain",
            url: "https://gh-proxy.com/https://github.com/MetaCubeX/meta-rules-dat/raw/refs/heads/meta/geo/geosite/github.mrs",
            path: "./ruleset/github.mrs",
            interval: 86400,
        },
        gitlab: {
            type: "http",
            format: "mrs",
            behavior: "domain",
            url: "https://gh-proxy.com/https://github.com/MetaCubeX/meta-rules-dat/raw/refs/heads/meta/geo/geosite/gitlab.mrs",
            path: "./ruleset/gitlab.mrs",
            interval: 86400,
        },
        "geolocation-!cn": {
            type: "http",
            format: "mrs",
            behavior: "domain",
            url: "https://gh-proxy.com/https://github.com/MetaCubeX/meta-rules-dat/raw/refs/heads/meta/geo/geosite/geolocation-!cn.mrs",
            path: "./ruleset/geolocation-!cn.mrs",
            interval: 86400,
        },
        "google-ip": {
            type: "http",
            format: "mrs",
            behavior: "ipcidr",
            url: "https://gh-proxy.com/https://github.com/MetaCubeX/meta-rules-dat/raw/refs/heads/meta/geo/geoip/google.mrs",
            path: "./ruleset/google-ip.mrs",
            interval: 86400,
        },
        "private-ip": {
            type: "http",
            format: "mrs",
            behavior: "ipcidr",
            url: "https://gh-proxy.com/https://github.com/MetaCubeX/meta-rules-dat/raw/refs/heads/meta/geo/geoip/private.mrs",
            path: "./ruleset/private-ip.mrs",
            interval: 86400,
        },
        "cn-ip": {
            type: "http",
            format: "mrs",
            behavior: "ipcidr",
            url: "https://gh-proxy.com/https://github.com/MetaCubeX/meta-rules-dat/raw/refs/heads/meta/geo/geoip/cn.mrs",
            path: "./ruleset/cn-ip.mrs",
            interval: 86400,
        },
        "telegram-ip": {
            type: "http",
            format: "mrs",
            behavior: "ipcidr",
            url: "https://gh-proxy.com/https://github.com/MetaCubeX/meta-rules-dat/raw/refs/heads/meta/geo/geoip/telegram.mrs",
            path: "./ruleset/telegram-ip.mrs",
            interval: 86400,
        },
    };

    params["rule-providers"] = ruleProviders;
    params["rules"] = rules;
}
// 覆写代理组
function overwriteProxyGroups (params) {
    const allProxies = (params.proxies || []).map((e) => e.name);

    const groups = [
        {
            type: "select",
            name: "🚀 节点选择",
            proxies: [
                "⚡ 自动选择",
                "DIRECT",
                "REJECT",
            ],
        },
        {
            name: "⚡ 自动选择",
            type: "url-test",
            proxies: allProxies.length > 0 ? allProxies : ["DIRECT"],
            url: "https://www.gstatic.com/generate_204",
            interval: 300,
            lazy: false,
        },
        {
            type: "select",
            name: "💬 AI 服务",
            proxies: [
                "🚀 节点选择",
                "DIRECT",
                "REJECT",
            ],
        },
        {
            type: "select",
            name: "📺 哔哩哔哩",
            proxies: [
                "🚀 节点选择",
                "DIRECT",
                "REJECT",
            ],
        },
        {
            type: "select",
            name: "📹 油管视频",
            proxies: [
                "🚀 节点选择",
                "DIRECT",
                "REJECT",
            ],
        },
        {
            type: "select",
            name: "🔍 谷歌服务",
            proxies: [
                "🚀 节点选择",
                "DIRECT",
                "REJECT",
            ],
        },
        {
            type: "select",
            name: "🏠 私有网络",
            proxies: [
                "DIRECT",
                "🚀 节点选择",
                "REJECT",
            ],
        },
        {
            type: "select",
            name: "🔒 国内服务",
            proxies: [
                "DIRECT",
                "🚀 节点选择",
                "REJECT",
            ],
        },
        {
            type: "select",
            name: "📲 电报消息",
            proxies: [
                "🚀 节点选择",
                "DIRECT",
                "REJECT",
            ],
        },
        {
            type: "select",
            name: "🐱 Github",
            proxies: [
                "🚀 节点选择",
                "DIRECT",
                "REJECT",
            ],
        },
        {
            type: "select",
            name: "🌐 非中国",
            proxies: [
                "🚀 节点选择",
                "DIRECT",
                "REJECT",
            ],
        },
        {
            type: "select",
            name: "🐟 漏网之鱼",
            proxies: [
                "🚀 节点选择",
                "DIRECT",
                "REJECT",
            ],
        },
    ];

    params["proxy-groups"] = groups;
}
// 防止 dns 泄露
function overwriteDns (params) {
    const cnDnsList = [
        "https://223.5.5.5/dns-query",
        "https://1.12.12.12/dns-query",
    ];
    const trustDnsList = [
        "https://ada.openbld.net/dns-query",
        'quic://dns.cooluc.com',
        "https://1.0.0.1/dns-query",
        "https://1.1.1.1/dns-query",
    ];

    const dnsOptions = {
        enable: true,
        "prefer-h3": true, // 如果 DNS 服务器支持 DoH3 会优先使用 h3
        "default-nameserver": cnDnsList, // 用于解析其他 DNS 服务器、和节点的域名，必须为 IP, 可为加密 DNS。注意这个只用来解析节点和其他的 dns，其他网络请求不归他管
        nameserver: trustDnsList, // 其他网络请求都归他管

        // 这个用于覆盖上面的 nameserver
        "nameserver-policy": {
            //[combinedUrls]: notionDns,
            "geosite:cn": cnDnsList,
            "geosite:geolocation-!cn": trustDnsList,
            // 如果你有一些内网使用的 DNS，应该定义在这里，多个域名用英文逗号分割
            // '+. 公司域名.com, www.4399.com, +.baidu.com': '10.0.0.1'
        },
        fallback: trustDnsList,
        "fallback-filter": {
            geoip: true,
            // 除了 geoip-code 配置的国家 IP, 其他的 IP 结果会被视为污染 geoip-code 配置的国家的结果会直接采用，否则将采用 fallback 结果
            "geoip-code": "CN",
            //geosite 列表的内容被视为已污染，匹配到 geosite 的域名，将只使用 fallback 解析，不去使用 nameserver
            geosite: ["gfw"],
            ipcidr: ["240.0.0.0/4"],
            domain: ["+.google.com", "+.facebook.com", "+.youtube.com"],
        },
    };

    // GitHub 加速前缀
    const githubPrefix = "https://fastgh.lainbo.com/";

    // GEO 数据 GitHub 资源原始下载地址
    const rawGeoxURLs = {
        geoip:
            "https://github.com/MetaCubeX/meta-rules-dat/releases/download/latest/geoip-lite.dat",
        geosite:
            "https://github.com/MetaCubeX/meta-rules-dat/releases/download/latest/geosite.dat",
        mmdb: "https://github.com/MetaCubeX/meta-rules-dat/releases/download/latest/country-lite.mmdb",
    };

    // 生成带有加速前缀的 GEO 数据资源对象
    const accelURLs = Object.fromEntries (
        Object.entries (rawGeoxURLs).map (([key, githubUrl]) => [
            key,
            `${githubPrefix}${githubUrl}`,
        ])
    );

    const otherOptions = {
        "unified-delay": true,
        "tcp-concurrent": true,
        profile: {
            "store-selected": true,
            "store-fake-ip": true,
        },
        sniffer: {
            enable: true,
            sniff: {
                TLS: {
                    ports: [443, 8443],
                },
                HTTP: {
                    ports: [80, "8080-8880"],
                    "override-destination": true,
                },
            },
        },
        "geodata-mode": true,
        "geox-url": accelURLs,
    };

    params.dns = { ...params.dns, ...dnsOptions };
    Object.keys (otherOptions).forEach ((key) => {
        params [key] = otherOptions [key];
    });
}

// 覆写hosts
function overwriteHosts (params) {
    const hosts = {
        "dns.alidns.com": ['223.5.5.5', '223.6.6.6', '2400:3200:baba::1', '2400:3200::1'],
        "doh.pub": ['120.53.53.53', '1.12.12.12']
    };
    params.hosts = hosts;
}

// 覆写Tunnel
function overwriteTunnel (params) {
    const tunnelOptions = {
        enable: true,
        stack: "system",
        device: "tun0",
        "dns-hijack": ["any:53", "tcp://any:53"],
        "auto-route": true,
        "auto-detect-interface": true,
        "strict-route": true,
        // 根据自己环境来看要排除哪些网段
        "route-exclude-address": [],
    };
    params.tun = { ...tunnelOptions };
}
