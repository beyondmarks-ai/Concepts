import { r as j, d as nr, j as n } from "./course.js";
const yt = [
    ["eastus", "East US"],
    ["eastus2", "East US 2"],
    ["centralus", "Central US"],
    ["westus2", "West US 2"],
    ["westus3", "West US 3"],
    ["canadacentral", "Canada Central"],
    ["brazilsouth", "Brazil South"],
    ["uksouth", "UK South"],
    ["northeurope", "North Europe"],
    ["westeurope", "West Europe"],
    ["francecentral", "France Central"],
    ["germanywestcentral", "Germany West Central"],
    ["swedencentral", "Sweden Central"],
    ["switzerlandnorth", "Switzerland North"],
    ["uaenorth", "UAE North"],
    ["southafricanorth", "South Africa North"],
    ["centralindia", "Central India"],
    ["southindia", "South India"],
    ["southeastasia", "Southeast Asia"],
    ["eastasia", "East Asia"],
    ["japaneast", "Japan East"],
    ["koreacentral", "Korea Central"],
    ["australiaeast", "Australia East"],
  ],
  tt = (e) => {
    var t;
    return ((t = yt.find(([s]) => s === e)) == null ? void 0 : t[1]) || e;
  },
  Vt = [
    {
      id: "core",
      name: "Start here: hierarchy",
      color: "#0a6fd6",
      color2: "#2aa0f0",
    },
    {
      id: "identity",
      name: "Identity (Microsoft Entra ID)",
      color: "#0b5cad",
      color2: "#4f8ff7",
    },
    {
      id: "governance",
      name: "Governance & cost",
      color: "#6b3fa0",
      color2: "#a172e0",
    },
    {
      id: "networking",
      name: "Networking",
      color: "#0d8a6f",
      color2: "#2cc2a0",
    },
    {
      id: "compute",
      name: "Compute & web",
      color: "#1f5fd1",
      color2: "#5b93f5",
    },
    {
      id: "containers",
      name: "Containers",
      color: "#3949ab",
      color2: "#7986e8",
    },
    { id: "storage", name: "Storage", color: "#16865a", color2: "#4cc28a" },
    { id: "databases", name: "Databases", color: "#c2491d", color2: "#f08a4b" },
    {
      id: "integration",
      name: "Integration & messaging",
      color: "#a1307f",
      color2: "#dc6ab7",
    },
    {
      id: "ai",
      name: "AI + machine learning",
      color: "#6a3fd8",
      color2: "#a07cf7",
    },
    { id: "analytics", name: "Analytics", color: "#0b7f95", color2: "#3cbfd6" },
    { id: "security", name: "Security", color: "#b42330", color2: "#ec5a63" },
    {
      id: "monitoring",
      name: "Monitoring",
      color: "#c17400",
      color2: "#f2a93b",
    },
    {
      id: "external",
      name: "Outside Azure",
      color: "#4a5563",
      color2: "#8392a6",
    },
  ],
  Te = Object.fromEntries(Vt.map((e) => [e.id, e])),
  N = (e, t, s, a, c) => ({
    k: e,
    label: t,
    type: "select",
    options: s.map((l) => (Array.isArray(l) ? l : [l, l])),
    def: a ?? (Array.isArray(s[0]) ? s[0][0] : s[0]),
    help: c,
  }),
  X = (e, t, s, a) => ({ k: e, label: t, type: "text", def: s, help: a }),
  q = (e, t, s, a) => ({ k: e, label: t, type: "toggle", def: !!s, help: a }),
  ce = (e, t, s, a, c, l) => ({
    k: e,
    label: t,
    type: "number",
    def: s,
    min: a,
    max: c,
    help: l,
  }),
  pe = q(
    "publicAccess",
    "Public network access",
    !0,
    "Turn off and use a private endpoint so the service is reachable only from your network.",
  ),
  Ae = q(
    "identity",
    "System-assigned managed identity",
    !1,
    "Gives this resource its own identity in Entra ID, so it can sign in to other Azure services without secrets.",
  ),
  _e = N(
    "zones",
    "Availability zones",
    [
      ["none", "No zone redundancy"],
      ["zonal", "Zone redundant (1, 2, 3)"],
    ],
    "none",
    "Spread across zones so one datacenter failure does not take it down.",
  ),
  f = (e) =>
    /^[\w.\-/:@]+$/.test(String(e))
      ? String(e)
      : `"${String(e).replace(/"/g, '\\"')}"`,
  Ne = (e, t) => (e ? " " + t : ""),
  Bt = [],
  z = (e, t, s, a = {}) =>
    Bt.push({ id: e, name: t, cat: s, kind: "resource", ...a });
z("tenant", "Tenant", "core", {
  kind: "container",
  parents: ["root"],
  abbr: "",
  defName: "Contoso",
  min: [380, 210],
  desc: "Your organisation in Microsoft Entra ID (formerly Azure AD). It holds every user, group and app identity, and every subscription trusts exactly one tenant.",
  hint: "A tenant is the top level. Drop it on the empty board.",
  fields: [
    X(
      "domain",
      "Primary domain",
      "contoso.onmicrosoft.com",
      "Every tenant gets a free *.onmicrosoft.com domain; you can add your own later.",
    ),
  ],
  portal:
    "Usually already exists: Azure portal → Microsoft Entra ID → Overview shows your tenant. To create a new one: Microsoft Entra ID → Manage tenants → + Create.",
  aka: "entra id azure ad directory organisation organization",
});
z("mgmtGroup", "Management group", "core", {
  kind: "container",
  parents: ["tenant", "mgmtGroup"],
  abbr: "mg",
  defName: "mg-contoso",
  arm: "Microsoft.Management/managementGroups",
  min: [320, 180],
  desc: "A folder for subscriptions. Policies and role assignments set on a management group flow down to every subscription inside it.",
  hint: "Management groups go inside a tenant (or inside another management group).",
  portal: "Azure portal → Management groups → + Create.",
  cli: (e) => `az account management-group create --name ${f(e.name)}`,
  aka: "mg landing zone hierarchy folder",
});
z("subscription", "Subscription", "core", {
  kind: "container",
  parents: ["tenant", "mgmtGroup"],
  abbr: "sub",
  defName: "sub-prod",
  arm: "Microsoft.Subscription",
  min: [340, 190],
  desc: "The billing and access boundary. Every resource is paid for through one subscription, and each subscription trusts one tenant for sign-in.",
  hint: "Subscriptions live inside a tenant (or a management group). Drag a Tenant onto the board first, then drop the subscription inside it.",
  fields: [
    N(
      "offer",
      "Offer",
      [
        "Pay-As-You-Go",
        "Microsoft Customer Agreement",
        "Enterprise Agreement",
        "Free trial",
        "Visual Studio subscriber",
      ],
      "Pay-As-You-Go",
    ),
    N(
      "env",
      "Environment",
      ["Production", "Development", "Test", "Shared / platform"],
      "Production",
    ),
  ],
  portal: "Azure portal → Subscriptions → + Add (needs a billing account).",
  aka: "billing account",
});
z("resourceGroup", "Resource group", "core", {
  kind: "container",
  parents: ["subscription"],
  abbr: "rg",
  defName: "rg-app-prod",
  arm: "Microsoft.Resources/resourceGroups",
  min: [300, 160],
  desc: "A container for resources that share a lifecycle: deploy, manage and delete them together. Has a region for its own metadata; resources inside can be in any region.",
  hint: "A resource group must be inside a subscription. Drop a Subscription into the tenant first, then put the resource group inside the subscription.",
  fields: [N("region", "Region", yt, "eastus")],
  portal: "Azure portal → Resource groups → + Create.",
  cli: (e) => `az group create --name ${f(e.name)} --location ${e.cfg.region}`,
  aka: "rg group",
});
const at =
  "lives in Microsoft Entra ID, at tenant level. Drop it inside the tenant box, not inside a subscription or resource group.";
z("user", "User", "identity", {
  parents: ["tenant"],
  defName: "Alex Kim",
  arm: "Microsoft.Entra/users",
  principal: !0,
  desc: "A person who signs in. Give users access by adding them to groups, and give the group a role.",
  hint: `A user ${at}`,
  fields: [
    X("upn", "User principal name", "alex@contoso.com"),
    N(
      "role",
      "Directory role",
      ["None", "Global Reader", "User Administrator", "Global Administrator"],
      "None",
      "Entra directory roles manage the tenant itself, not Azure resources.",
    ),
  ],
  portal: "Azure portal → Microsoft Entra ID → Users → + New user.",
  cli: (e) =>
    `az ad user create --display-name ${f(e.name)} --user-principal-name ${f(e.cfg.upn)} --password <initial-password> --force-change-password-next-sign-in true`,
  aka: "person account member",
});
z("group", "Group", "identity", {
  parents: ["tenant"],
  abbr: "grp",
  defName: "grp-developers",
  arm: "Microsoft.Entra/groups",
  principal: !0,
  desc: "A set of users (or apps). Assign Azure roles to groups instead of to people, so access follows the team, not the person.",
  hint: `A group ${at}`,
  fields: [
    N("gtype", "Group type", ["Security", "Microsoft 365"], "Security"),
    N("membership", "Membership", ["Assigned", "Dynamic user"], "Assigned"),
  ],
  portal: "Azure portal → Microsoft Entra ID → Groups → + New group.",
  cli: (e) =>
    `az ad group create --display-name ${f(e.name)} --mail-nickname ${f(e.name.replace(/[^\w-]/g, ""))}`,
  aka: "team security group",
});
z("appReg", "App registration", "identity", {
  parents: ["tenant"],
  abbr: "app",
  defName: "app-shop-api",
  arm: "Microsoft.Entra/applications",
  principal: !0,
  desc: "The identity definition of an application you build: sign-in settings, redirect URLs, API permissions and secrets/certificates. Creating one also creates a service principal in your tenant.",
  hint: `An app registration ${at}`,
  fields: [
    N(
      "audience",
      "Who can sign in",
      [
        "This tenant only",
        "Any Entra tenant",
        "Any Entra tenant + personal accounts",
      ],
      "This tenant only",
    ),
    N(
      "cred",
      "Credential",
      ["Federated (workload identity)", "Certificate", "Client secret"],
      "Federated (workload identity)",
      "Federated credentials let GitHub Actions or AKS sign in with no secret to leak.",
    ),
  ],
  portal:
    "Azure portal → Microsoft Entra ID → App registrations → + New registration.",
  cli: (e) => `az ad app create --display-name ${f(e.name)}
az ad sp create --id <appId-from-previous-command>`,
  aka: "application oauth oidc service principal client id",
});
z("enterpriseApp", "Enterprise app (service principal)", "identity", {
  parents: ["tenant"],
  abbr: "sp",
  defName: "sp-github-deploy",
  arm: "Microsoft.Entra/servicePrincipals",
  principal: !0,
  desc: "The identity an app uses inside your tenant. Roles are assigned to the service principal. Pipelines (GitHub Actions, Azure DevOps) deploy with one.",
  hint: `A service principal ${at}`,
  portal: "Azure portal → Microsoft Entra ID → Enterprise applications.",
  cli: (e) =>
    `az ad sp create-for-rbac --name ${f(e.name)} --role Contributor --scopes <scope-id>   # or use a federated credential instead of a secret`,
  aka: "service principal spn ci cd pipeline",
});
z("conditionalAccess", "Conditional Access policy", "identity", {
  parents: ["tenant"],
  abbr: "ca",
  defName: "ca-require-mfa",
  noTraffic: !0,
  desc: "If/then rules for sign-in: for example, require MFA for admins, or block sign-ins from unknown countries. Needs Entra ID P1 or higher.",
  hint: `A Conditional Access policy ${at}`,
  fields: [
    N(
      "rule",
      "Policy",
      [
        "Require MFA for all users",
        "Require MFA for admins",
        "Block legacy authentication",
        "Require compliant device",
        "Block risky sign-ins",
      ],
      "Require MFA for all users",
    ),
    N(
      "state",
      "State",
      ["Report-only", "On"],
      "Report-only",
      "Start in report-only to see who would be affected.",
    ),
  ],
  portal:
    "Azure portal → Microsoft Entra ID → Security → Conditional Access → + Create new policy.",
  aka: "mfa sign in policy zero trust",
});
z("managedIdentity", "Managed identity (user-assigned)", "identity", {
  parents: ["resourceGroup"],
  abbr: "id",
  defName: "id-app-prod",
  arm: "Microsoft.ManagedIdentity/userAssignedIdentities",
  principal: !0,
  noTraffic: !0,
  desc: "An identity Azure manages for you (no passwords). Attach it to apps or VMs, then give it roles on the resources they need. One identity can be shared by several resources.",
  hint: "A user-assigned managed identity is an Azure resource, so it goes inside a resource group.",
  fields: [N("region", "Region", [["", "Same as resource group"], ...yt], "")],
  portal: "Azure portal → Managed Identities → + Create.",
  cli: (e, t) =>
    `az identity create --resource-group ${f(t.rg)} --name ${f(e.name)}`,
  aka: "msi uami workload identity passwordless",
});
z("policy", "Policy assignment", "governance", {
  parents: ["mgmtGroup", "subscription", "resourceGroup"],
  abbr: "pol",
  defName: "pol-allowed-regions",
  arm: "Microsoft.Authorization/policyAssignments",
  noTraffic: !0,
  desc: "Guardrails that apply to everything in its scope: allowed regions, required tags, no public IPs, and more. Can audit, deny or auto-fix.",
  hint: "A policy is assigned to a management group, a subscription or a resource group. Drop it inside one of those.",
  fields: [
    N(
      "def",
      "Policy",
      [
        "Allowed locations",
        "Require a tag on resources",
        "Storage accounts should disable public network access",
        "Not allowed resource types",
        "Azure Security Benchmark (initiative)",
      ],
      "Allowed locations",
    ),
    N(
      "effect",
      "Effect",
      ["Deny", "Audit", "Modify", "DeployIfNotExists"],
      "Deny",
    ),
  ],
  portal: "Azure portal → Policy → Assignments → Assign policy.",
  cli: (e, t) =>
    `az policy assignment create --name ${f(e.name)} --policy <policy-definition-id> --scope ${t.scope}`,
  aka: "guardrail compliance governance",
});
z("budget", "Budget", "governance", {
  parents: ["subscription", "resourceGroup"],
  abbr: "budget",
  defName: "budget-monthly",
  noTraffic: !0,
  desc: "A spending limit that emails you (or triggers an action group) when actual or forecast cost crosses a threshold. It alerts; it does not stop resources.",
  hint: "A budget is set on a subscription or a resource group. Drop it inside one of those.",
  fields: [
    ce("amount", "Monthly amount (USD)", 500, 1, 1e7),
    ce("alert", "Alert at (%)", 80, 1, 200),
  ],
  portal: "Azure portal → Cost Management → Budgets → + Add.",
  aka: "cost money spending finops",
});
z("lock", "Resource lock", "governance", {
  parents: ["subscription", "resourceGroup"],
  abbr: "lock",
  defName: "lock-no-delete",
  noTraffic: !0,
  desc: "Stops accidental deletion (CanNotDelete) or any change (ReadOnly) of everything in its scope, even by owners.",
  hint: "A lock is placed on a subscription or a resource group.",
  fields: [
    N("level", "Lock type", ["CanNotDelete", "ReadOnly"], "CanNotDelete"),
  ],
  portal: "Open the resource group or subscription → Settings → Locks → + Add.",
  cli: (e, t) =>
    t.rg
      ? `az lock create --name ${f(e.name)} --lock-type ${e.cfg.level} --resource-group ${f(t.rg)}`
      : `az lock create --name ${f(e.name)} --lock-type ${e.cfg.level}`,
  aka: "protect delete",
});
z("defender", "Microsoft Defender for Cloud", "governance", {
  parents: ["subscription"],
  defName: "Defender for Cloud",
  noTraffic: !0,
  desc: "Security posture (secure score, recommendations) for the whole subscription, plus paid Defender plans that detect threats on servers, storage, SQL, containers and more.",
  hint: "Defender for Cloud is switched on per subscription. Drop it inside a subscription.",
  fields: [
    q("servers", "Defender for Servers", !0),
    q("storage", "Defender for Storage", !0),
    q("sql", "Defender for Databases", !1),
    q("containers", "Defender for Containers", !1),
  ],
  portal:
    "Azure portal → Microsoft Defender for Cloud → Environment settings → your subscription.",
  cli: () =>
    "az security pricing create --name VirtualMachines --tier standard",
  aka: "security posture cspm cwpp secure score",
});
z("vnet", "Virtual network", "networking", {
  kind: "container",
  parents: ["resourceGroup"],
  abbr: "vnet",
  defName: "vnet-app-prod",
  arm: "Microsoft.Network/virtualNetworks",
  min: [280, 150],
  desc: "Your private network in Azure. Split it into subnets; resources in it get private IPs and can talk to each other. VNets in the same or other regions can be peered.",
  hint: "A virtual network goes inside a resource group.",
  fields: [
    X(
      "space",
      "Address space",
      "10.0.0.0/16",
      "Pick a range that does not overlap other VNets or your on-premises network.",
    ),
    N("region", "Region", [["", "Same as resource group"], ...yt], ""),
  ],
  portal: "Azure portal → Virtual networks → + Create.",
  cli: (e, t) =>
    `az network vnet create --resource-group ${f(t.rg)} --name ${f(e.name)} --location ${t.region} --address-prefixes ${e.cfg.space}`,
  aka: "vnet network vpc private network",
});
z("subnet", "Subnet", "networking", {
  kind: "container",
  parents: ["vnet"],
  abbr: "snet",
  defName: "snet-app",
  arm: "subnets",
  min: [220, 104],
  desc: "A slice of a virtual network’s address space. Security rules (NSG), routes and NAT are attached per subnet. Some services need their own subnet with a fixed name.",
  hint: "A subnet is part of a virtual network. Drop a Virtual network into a resource group first, then put the subnet inside it.",
  fields: [
    X(
      "prefix",
      "Address range",
      "10.0.1.0/24",
      "Must be inside the VNet’s address space and not overlap other subnets. Azure keeps 5 addresses in every subnet.",
    ),
    N(
      "delegation",
      "Delegated to",
      [
        "None",
        "Microsoft.Web/serverFarms (App Service)",
        "Microsoft.App/environments (Container Apps)",
        "Microsoft.Sql/managedInstances",
        "Microsoft.DBforPostgreSQL/flexibleServers",
      ],
      "None",
      "Delegation hands the subnet to one service (needed for App Service VNet integration, Container Apps and more).",
    ),
  ],
  portal: "Open the virtual network → Settings → Subnets → + Subnet.",
  cli: (e, t) =>
    `az network vnet subnet create --resource-group ${f(t.rg)} --vnet-name ${f(t.vnet)} --name ${f(e.name)} --address-prefixes ${e.cfg.prefix}${e.cfg.delegation && e.cfg.delegation !== "None" ? ` --delegations ${e.cfg.delegation.split(" ")[0]}` : ""}`,
  aka: "snet cidr range",
});
z("nsg", "Network security group", "networking", {
  parents: ["resourceGroup"],
  abbr: "nsg",
  defName: "nsg-app",
  arm: "Microsoft.Network/networkSecurityGroups",
  noTraffic: !0,
  desc: "A stateful firewall for a subnet or a NIC: allow/deny rules by source, destination, port and protocol. Connect it to a subnet to apply it.",
  hint: "An NSG is a resource in a resource group. Then connect it to a subnet (drag its handle to the subnet).",
  connectHint:
    "A network security group protects a subnet or a network interface. Connect it to a subnet.",
  fields: [
    X(
      "rules",
      "Inbound rules",
      "Allow 443 from Internet; deny all else",
      "Summary of the rules you plan.",
    ),
  ],
  portal:
    "Azure portal → Network security groups → + Create, then Subnets → + Associate.",
  cli: (e, t) =>
    `az network nsg create --resource-group ${f(t.rg)} --name ${f(e.name)} --location ${t.region}`,
  aka: "firewall rules acl security group port",
});
z("asg", "Application security group", "networking", {
  parents: ["resourceGroup"],
  abbr: "asg",
  defName: "asg-web",
  arm: "Microsoft.Network/applicationSecurityGroups",
  noTraffic: !0,
  desc: "A label for VMs/NICs (like “web” or “db”) that NSG rules can use instead of IP addresses.",
  hint: "An application security group goes inside a resource group.",
  connectHint:
    "An application security group tags network interfaces or VMs. Connect it to a VM or NIC.",
  portal: "Azure portal → Application security groups → + Create.",
  cli: (e, t) =>
    `az network asg create --resource-group ${f(t.rg)} --name ${f(e.name)}`,
  aka: "tag nsg",
});
z("routeTable", "Route table", "networking", {
  parents: ["resourceGroup"],
  abbr: "rt",
  defName: "rt-to-firewall",
  arm: "Microsoft.Network/routeTables",
  noTraffic: !0,
  desc: "Custom routes (user-defined routes) for a subnet, for example sending all internet-bound traffic (0.0.0.0/0) through a firewall.",
  hint: "A route table goes inside a resource group, then connect it to a subnet.",
  connectHint:
    "A route table steers a subnet’s traffic. Connect it to a subnet.",
  fields: [
    X("routes", "Routes", "0.0.0.0/0 → Virtual appliance (firewall IP)"),
  ],
  portal: "Azure portal → Route tables → + Create, then Subnets → + Associate.",
  cli: (e, t) =>
    `az network route-table create --resource-group ${f(t.rg)} --name ${f(e.name)}`,
  aka: "udr user defined route",
});
z("natGateway", "NAT gateway", "networking", {
  parents: ["resourceGroup"],
  abbr: "ng",
  defName: "ng-outbound",
  arm: "Microsoft.Network/natGateways",
  noTraffic: !0,
  desc: "Gives a subnet reliable outbound internet access through fixed public IPs, without exposing anything inbound.",
  hint: "A NAT gateway goes inside a resource group, then connect it to a subnet.",
  connectHint:
    "A NAT gateway gives a subnet outbound internet. Connect it to a subnet.",
  portal: "Azure portal → NAT gateways → + Create.",
  cli: (e, t) =>
    `az network nat gateway create --resource-group ${f(t.rg)} --name ${f(e.name)} --public-ip-addresses <public-ip-name>`,
  aka: "outbound snat egress",
});
z("publicIp", "Public IP address", "networking", {
  parents: ["resourceGroup"],
  abbr: "pip",
  defName: "pip-app",
  arm: "Microsoft.Network/publicIPAddresses",
  noTraffic: !0,
  desc: "An internet-facing IP address you attach to a load balancer, application gateway, bastion, firewall, NAT gateway or VM.",
  hint: "A public IP goes inside a resource group, then connect it to what should use it.",
  connectHint:
    "A public IP is attached to something: connect it to a load balancer, application gateway, bastion, firewall, NAT gateway, VPN gateway or VM.",
  fields: [
    N(
      "sku",
      "SKU",
      ["Standard"],
      "Standard",
      "Basic public IPs are retired; use Standard.",
    ),
    _e,
  ],
  portal: "Azure portal → Public IP addresses → + Create.",
  cli: (e, t) =>
    `az network public-ip create --resource-group ${f(t.rg)} --name ${f(e.name)} --sku Standard${e.cfg.zones === "zonal" ? " --zone 1 2 3" : ""}`,
  aka: "pip internet address",
});
z("nic", "Network interface", "networking", {
  parents: ["subnet"],
  abbr: "nic",
  defName: "nic-vm-01",
  arm: "Microsoft.Network/networkInterfaces",
  desc: "The network card of a VM. It sits in a subnet and gets a private IP. (A VM created in the portal gets one automatically.)",
  hint: "A network interface connects to a network, so it must be inside a subnet.",
  portal:
    "Created with the VM. Standalone: Azure portal → Network interfaces → + Create.",
  cli: (e, t) =>
    `az network nic create --resource-group ${f(t.rg)} --name ${f(e.name)} --vnet-name ${f(t.vnet)} --subnet ${f(t.subnet)}`,
  aka: "nic network card",
});
z("lb", "Load balancer", "networking", {
  parents: ["resourceGroup", "subnet"],
  abbr: "lbe",
  defName: "lbe-app",
  arm: "Microsoft.Network/loadBalancers",
  desc: "Layer 4 (TCP/UDP) load balancing across VMs or scale sets. Public (with a public IP) or internal (inside a subnet).",
  hint: "A load balancer goes in a resource group (public) or a subnet (internal).",
  fields: [
    N("type", "Type", ["Public", "Internal"], "Public"),
    N("sku", "SKU", ["Standard", "Gateway"], "Standard"),
  ],
  portal: "Azure portal → Load balancers → + Create.",
  cli: (e, t) =>
    `az network lb create --resource-group ${f(t.rg)} --name ${f(e.name)} --sku Standard${t.subnet ? ` --vnet-name ${f(t.vnet)} --subnet ${f(t.subnet)}` : " --public-ip-address <public-ip-name>"}`,
  aka: "l4 load balancer lb",
});
z("appGateway", "Application Gateway", "networking", {
  parents: ["subnet"],
  abbr: "agw",
  defName: "agw-app",
  arm: "Microsoft.Network/applicationGateways",
  identity: !0,
  dedicated: "appGateway",
  desc: "A regional layer 7 (HTTP/S) load balancer: TLS termination, path-based routing, and an optional Web Application Firewall. Needs its own subnet.",
  hint: "An Application Gateway lives in its own subnet. Put it inside a subnet that holds nothing else.",
  fields: [
    N("sku", "Tier", ["Standard_v2", "WAF_v2"], "WAF_v2"),
    ce("capacity", "Min instances", 2, 0, 125),
    _e,
  ],
  portal: "Azure portal → Application gateways → + Create.",
  aka: "agw waf l7 reverse proxy ingress",
});
z("wafPolicy", "WAF policy", "networking", {
  parents: ["resourceGroup"],
  abbr: "waf",
  defName: "waf-app",
  arm: "Microsoft.Network/ApplicationGatewayWebApplicationFirewallPolicies",
  noTraffic: !0,
  desc: "Web Application Firewall rules (OWASP core rule set, bot protection, custom rules) used by Application Gateway or Front Door.",
  hint: "A WAF policy goes inside a resource group, then connect it to an Application Gateway or Front Door.",
  connectHint:
    "A WAF policy protects an Application Gateway or a Front Door. Connect it to one of those.",
  fields: [N("mode", "Mode", ["Prevention", "Detection"], "Prevention")],
  portal: "Azure portal → Web Application Firewall policies (WAF) → + Create.",
  cli: (e, t) =>
    `az network application-gateway waf-policy create --resource-group ${f(t.rg)} --name ${f(e.name)}`,
  aka: "owasp firewall",
});
z("frontDoor", "Azure Front Door", "networking", {
  parents: ["resourceGroup"],
  abbr: "afd",
  defName: "afd-app",
  arm: "Microsoft.Cdn/profiles",
  identity: !0,
  desc: "Global entry point for web apps: anycast edge, CDN caching, TLS, WAF and fast failover between regions.",
  hint: "Front Door is global, but the resource still lives in a resource group.",
  fields: [
    N(
      "sku",
      "Tier",
      ["Standard_AzureFrontDoor", "Premium_AzureFrontDoor"],
      "Standard_AzureFrontDoor",
      "Premium adds private link to origins and managed WAF rules.",
    ),
  ],
  portal: "Azure portal → Front Door and CDN profiles → + Create.",
  cli: (e, t) =>
    `az afd profile create --resource-group ${f(t.rg)} --profile-name ${f(e.name)} --sku ${e.cfg.sku}`,
  aka: "cdn edge global load balancer afd",
});
z("trafficManager", "Traffic Manager", "networking", {
  parents: ["resourceGroup"],
  abbr: "traf",
  defName: "traf-app",
  arm: "Microsoft.Network/trafficManagerProfiles",
  desc: "DNS-based traffic routing across regions (priority, performance, weighted, geographic). Works for any protocol.",
  hint: "Traffic Manager goes inside a resource group.",
  fields: [
    N(
      "routing",
      "Routing method",
      ["Performance", "Priority", "Weighted", "Geographic"],
      "Performance",
    ),
  ],
  portal: "Azure portal → Traffic Manager profiles → + Create.",
  cli: (e, t) =>
    `az network traffic-manager profile create --resource-group ${f(t.rg)} --name ${f(e.name)} --routing-method ${e.cfg.routing} --unique-dns-name ${f(e.name)}`,
  aka: "dns failover global",
});
z("firewall", "Azure Firewall", "networking", {
  parents: ["subnet"],
  abbr: "afw",
  defName: "afw-hub",
  arm: "Microsoft.Network/azureFirewalls",
  subnetName: "AzureFirewallSubnet",
  desc: "A managed, stateful network firewall, usually in a hub VNet, that inspects and filters traffic between spokes, on-premises and the internet.",
  hint: "Azure Firewall needs its own subnet named exactly AzureFirewallSubnet (/26 or larger).",
  fields: [N("sku", "Tier", ["Standard", "Premium", "Basic"], "Standard"), _e],
  portal: "Azure portal → Firewalls → + Create.",
  aka: "hub egress inspection nva",
});
z("firewallPolicy", "Firewall policy", "networking", {
  parents: ["resourceGroup"],
  abbr: "afwp",
  defName: "afwp-hub",
  arm: "Microsoft.Network/firewallPolicies",
  noTraffic: !0,
  desc: "The rule collections (network, application, DNAT) an Azure Firewall enforces. One policy can be shared by many firewalls.",
  hint: "A firewall policy goes inside a resource group, then connect it to an Azure Firewall.",
  connectHint:
    "A firewall policy is used by an Azure Firewall. Connect it to the firewall.",
  portal: "Azure portal → Firewall Policies → + Create.",
  cli: (e, t) =>
    `az network firewall policy create --resource-group ${f(t.rg)} --name ${f(e.name)}`,
  aka: "rules",
});
z("bastion", "Azure Bastion", "networking", {
  parents: ["subnet"],
  abbr: "bas",
  defName: "bas-hub",
  arm: "Microsoft.Network/bastionHosts",
  subnetName: "AzureBastionSubnet",
  desc: "Secure RDP/SSH to your VMs from the browser over TLS, so VMs need no public IP and no open 3389/22 ports.",
  hint: "Azure Bastion needs its own subnet named exactly AzureBastionSubnet (/26 or larger).",
  fields: [
    N("sku", "Tier", ["Basic", "Standard", "Premium", "Developer"], "Standard"),
  ],
  portal: "Azure portal → Bastions → + Create.",
  cli: (e, t) =>
    `az network bastion create --resource-group ${f(t.rg)} --name ${f(e.name)} --vnet-name ${f(t.vnet)} --public-ip-address <public-ip-name> --location ${t.region} --sku ${e.cfg.sku}`,
  aka: "jump box rdp ssh remote access",
});
z("vpnGateway", "VPN gateway", "networking", {
  parents: ["subnet"],
  abbr: "vpng",
  defName: "vpng-hub",
  arm: "Microsoft.Network/virtualNetworkGateways",
  subnetName: "GatewaySubnet",
  desc: "Encrypted site-to-site or point-to-site tunnels over the internet between your VNet and on-premises networks or laptops.",
  hint: "A VPN gateway needs its own subnet named exactly GatewaySubnet (/27 or larger).",
  fields: [
    N("sku", "SKU", ["VpnGw1AZ", "VpnGw2AZ", "VpnGw3AZ"], "VpnGw1AZ"),
    N(
      "type",
      "Connection",
      ["Site-to-site", "Point-to-site", "Both"],
      "Site-to-site",
    ),
  ],
  portal: "Azure portal → Virtual network gateways → + Create.",
  aka: "vpn hybrid on premises tunnel ipsec",
});
z("localGateway", "Local network gateway", "networking", {
  parents: ["resourceGroup"],
  abbr: "lgw",
  defName: "lgw-office",
  arm: "Microsoft.Network/localNetworkGateways",
  desc: "Azure’s record of your on-premises VPN device: its public IP and the address ranges behind it.",
  hint: "A local network gateway goes inside a resource group.",
  fields: [
    X("ip", "On-premises device IP", "203.0.113.10"),
    X("ranges", "On-premises ranges", "192.168.0.0/16"),
  ],
  portal: "Azure portal → Local network gateways → + Create.",
  cli: (e, t) =>
    `az network local-gateway create --resource-group ${f(t.rg)} --name ${f(e.name)} --gateway-ip-address ${e.cfg.ip} --local-address-prefixes ${e.cfg.ranges}`,
  aka: "on premises vpn device",
});
z("expressRoute", "ExpressRoute circuit", "networking", {
  parents: ["resourceGroup"],
  abbr: "erc",
  defName: "erc-dc",
  arm: "Microsoft.Network/expressRouteCircuits",
  desc: "A private, dedicated connection from your datacenter to Azure through a connectivity provider. Does not go over the internet.",
  hint: "An ExpressRoute circuit goes inside a resource group.",
  fields: [
    N(
      "bw",
      "Bandwidth",
      ["50 Mbps", "200 Mbps", "1 Gbps", "10 Gbps"],
      "1 Gbps",
    ),
  ],
  portal: "Azure portal → ExpressRoute circuits → + Create.",
  aka: "private connection hybrid datacenter",
});
z("privateEndpoint", "Private endpoint", "networking", {
  parents: ["subnet"],
  abbr: "pep",
  defName: "pep-app",
  arm: "Microsoft.Network/privateEndpoints",
  desc: "A private IP in your subnet that maps to one PaaS service (Storage, SQL, Key Vault…). Turn off the service’s public access and traffic stays on your network.",
  hint: "A private endpoint gets a private IP, so it must be inside a subnet. Then connect it to the service it exposes.",
  connectHint:
    "A private endpoint exposes one PaaS service. Connect it to a storage account, SQL server, Key Vault, Cosmos DB, web app or similar.",
  fields: [
    X(
      "subresource",
      "Sub-resource",
      "auto",
      "For example blob, sqlServer, vault, sites. “auto” picks the usual one for the connected service.",
    ),
  ],
  portal:
    "Open the target service → Networking → Private endpoint connections → + Private endpoint.",
  aka: "private link pep",
});
z("privateDnsZone", "Private DNS zone", "networking", {
  parents: ["resourceGroup"],
  abbr: "pdns",
  defName: "privatelink.blob.core.windows.net",
  arm: "Microsoft.Network/privateDnsZones",
  noTraffic: !0,
  desc: "Resolves service names (like mystore.blob.core.windows.net) to private endpoint IPs for VNets linked to it. Every private endpoint needs one.",
  hint: "A private DNS zone goes inside a resource group, then connect it to the virtual networks that should use it.",
  connectHint:
    "A private DNS zone is linked to virtual networks. Connect it to a VNet.",
  portal:
    "Azure portal → Private DNS zones → + Create, then Virtual network links → + Add.",
  cli: (e, t) =>
    `az network private-dns zone create --resource-group ${f(t.rg)} --name ${f(e.name)}`,
  aka: "dns private link name resolution",
});
z("dnsZone", "DNS zone", "networking", {
  parents: ["resourceGroup"],
  abbr: "dns",
  defName: "contoso.com",
  arm: "Microsoft.Network/dnszones",
  noTraffic: !0,
  desc: "Hosts your public domain’s DNS records (A, CNAME, TXT…) on Azure’s global name servers.",
  hint: "A DNS zone goes inside a resource group.",
  connectHint:
    "A DNS zone holds records that point at endpoints. Draw traffic from the internet to your entry point instead.",
  portal: "Azure portal → DNS zones → + Create.",
  cli: (e, t) =>
    `az network dns zone create --resource-group ${f(t.rg)} --name ${f(e.name)}`,
  aka: "domain records",
});
z("ddos", "DDoS protection plan", "networking", {
  parents: ["resourceGroup"],
  abbr: "ddos",
  defName: "ddos-plan",
  arm: "Microsoft.Network/ddosProtectionPlans",
  noTraffic: !0,
  desc: "Adaptive protection against volumetric attacks for public IPs in the VNets you link to the plan.",
  hint: "A DDoS protection plan goes inside a resource group, then connect it to virtual networks.",
  connectHint:
    "A DDoS protection plan protects virtual networks. Connect it to a VNet.",
  portal: "Azure portal → DDoS protection plans → + Create.",
  cli: (e, t) =>
    `az network ddos-protection create --resource-group ${f(t.rg)} --name ${f(e.name)}`,
  aka: "attack",
});
z("networkWatcher", "Network Watcher", "networking", {
  parents: ["resourceGroup"],
  abbr: "nw",
  defName: "NetworkWatcher_eastus",
  arm: "Microsoft.Network/networkWatchers",
  noTraffic: !0,
  desc: "Network diagnostics per region: connection troubleshoot, IP flow verify, packet capture and flow logs. Azure enables it automatically.",
  hint: "Network Watcher lives in a resource group (Azure creates NetworkWatcherRG for you).",
  portal: "Azure portal → Network Watcher.",
  aka: "diagnostics flow logs",
});
const $n =
  "needs a network, so it goes inside a subnet. Drop a Virtual network into the resource group, add a Subnet, then put it in the subnet.";
z("vm", "Virtual machine", "compute", {
  parents: ["subnet"],
  abbr: "vm",
  defName: "vm-web-01",
  arm: "Microsoft.Compute/virtualMachines",
  identity: !0,
  desc: "A Windows or Linux server you fully control. Pick a size (CPU/RAM), an image and disks. You patch and secure the OS.",
  hint: `A virtual machine ${$n}`,
  fields: [
    N(
      "os",
      "Image",
      [
        "Ubuntu Server 24.04 LTS",
        "Windows Server 2022 Datacenter",
        "Windows Server 2025 Datacenter",
        "Red Hat Enterprise Linux 9",
      ],
      "Ubuntu Server 24.04 LTS",
    ),
    N(
      "size",
      "Size",
      [
        "Standard_B2s",
        "Standard_D2s_v5",
        "Standard_D4s_v5",
        "Standard_E4s_v5",
        "Standard_F4s_v2",
      ],
      "Standard_B2s",
    ),
    N(
      "disk",
      "OS disk",
      ["Premium SSD", "Standard SSD", "Standard HDD"],
      "Premium SSD",
    ),
    q(
      "publicIp",
      "Public IP",
      !1,
      "Avoid: use Azure Bastion for admin access instead.",
    ),
    N("zone", "Availability zone", ["None", "1", "2", "3"], "None"),
    Ae,
  ],
  portal: "Azure portal → Virtual machines → + Create → Azure virtual machine.",
  cli: (e, t) =>
    `az vm create --resource-group ${f(t.rg)} --name ${f(e.name)} --image ${/Ubuntu/.test(e.cfg.os) ? "Ubuntu2404" : /2025/.test(e.cfg.os) ? "Win2025Datacenter" : /Windows/.test(e.cfg.os) ? "Win2022Datacenter" : "RHELRaw9"} --size ${e.cfg.size} --vnet-name ${f(t.vnet)} --subnet ${f(t.subnet)}${e.cfg.publicIp ? "" : ' --public-ip-address ""'}${/Windows/.test(e.cfg.os) ? " --admin-username azureadmin --admin-password <password>" : " --admin-username azureuser --generate-ssh-keys"}${e.cfg.zone !== "None" ? ` --zone ${e.cfg.zone}` : ""}${Ne(e.cfg.identity, "--assign-identity")}`,
  aka: "server iaas linux windows vm",
});
z("vmss", "VM scale set", "compute", {
  parents: ["subnet"],
  abbr: "vmss",
  defName: "vmss-web",
  arm: "Microsoft.Compute/virtualMachineScaleSets",
  identity: !0,
  desc: "A group of identical VMs that scales out and in automatically, usually behind a load balancer.",
  hint: `A scale set ${$n}`,
  fields: [
    N(
      "os",
      "Image",
      ["Ubuntu Server 24.04 LTS", "Windows Server 2022 Datacenter"],
      "Ubuntu Server 24.04 LTS",
    ),
    N(
      "size",
      "Size",
      ["Standard_B2s", "Standard_D2s_v5", "Standard_D4s_v5"],
      "Standard_D2s_v5",
    ),
    ce("count", "Instances", 2, 0, 1e3),
    _e,
    Ae,
  ],
  portal: "Azure portal → Virtual machine scale sets → + Create.",
  cli: (e, t) =>
    `az vmss create --resource-group ${f(t.rg)} --name ${f(e.name)} --image ${/Ubuntu/.test(e.cfg.os) ? "Ubuntu2404" : "Win2022Datacenter"} --vm-sku ${e.cfg.size} --instance-count ${e.cfg.count} --vnet-name ${f(t.vnet)} --subnet ${f(t.subnet)} --orchestration-mode Flexible${e.cfg.zones === "zonal" ? " --zones 1 2 3" : ""}${Ne(e.cfg.identity, "--assign-identity")}`,
  aka: "autoscale vmss",
});
z("availabilitySet", "Availability set", "compute", {
  parents: ["resourceGroup"],
  abbr: "avail",
  defName: "avail-web",
  arm: "Microsoft.Compute/availabilitySets",
  noTraffic: !0,
  desc: "Spreads VMs across fault and update domains in one datacenter. Prefer availability zones where the region has them.",
  hint: "An availability set goes inside a resource group, then connect it to VMs.",
  connectHint:
    "An availability set groups virtual machines. Connect it to a VM.",
  portal: "Azure portal → Availability sets → + Create.",
  cli: (e, t) =>
    `az vm availability-set create --resource-group ${f(t.rg)} --name ${f(e.name)}`,
  aka: "fault domain",
});
z("disk", "Managed disk", "compute", {
  parents: ["resourceGroup"],
  abbr: "disk",
  defName: "disk-data-01",
  arm: "Microsoft.Compute/disks",
  noTraffic: !0,
  desc: "A block storage disk for a VM: OS or data. Choose the performance tier and size.",
  hint: "A managed disk goes inside a resource group, then connect it to a VM.",
  connectHint:
    "A managed disk attaches to a virtual machine. Connect it to a VM.",
  fields: [
    N(
      "sku",
      "Type",
      [
        "Premium_LRS",
        "PremiumV2_LRS",
        "StandardSSD_LRS",
        "Standard_LRS",
        "UltraSSD_LRS",
      ],
      "Premium_LRS",
    ),
    ce("size", "Size (GiB)", 128, 4, 65536),
  ],
  portal: "Azure portal → Disks → + Create.",
  cli: (e, t) =>
    `az disk create --resource-group ${f(t.rg)} --name ${f(e.name)} --size-gb ${e.cfg.size} --sku ${e.cfg.sku}`,
  aka: "storage block ssd",
});
z("appServicePlan", "App Service plan", "compute", {
  kind: "container",
  parents: ["resourceGroup"],
  abbr: "asp",
  defName: "asp-app-prod",
  arm: "Microsoft.Web/serverfarms",
  min: [230, 110],
  desc: "The servers your web apps and function apps run on. Its tier sets price, features and how far it can scale; every app inside shares it.",
  hint: "An App Service plan goes inside a resource group.",
  fields: [
    N("os", "Operating system", ["Linux", "Windows"], "Linux"),
    N(
      "sku",
      "Pricing tier",
      ["B1", "S1", "P0v3", "P1v3", "P2v3", "P1mv3", "I1v2"],
      "P0v3",
      "Premium v3 adds zone redundancy and faster scale; B/S tiers are for dev/test.",
    ),
    ce("instances", "Instances", 2, 1, 30),
    _e,
  ],
  portal: "Azure portal → App Service plans → + Create.",
  cli: (e, t) =>
    `az appservice plan create --resource-group ${f(t.rg)} --name ${f(e.name)} --sku ${e.cfg.sku} --number-of-workers ${e.cfg.instances}${e.cfg.os === "Linux" ? " --is-linux" : ""}${e.cfg.zones === "zonal" ? " --zone-redundant" : ""}`,
  aka: "server farm asp",
});
z("webApp", "Web app (App Service)", "compute", {
  parents: ["appServicePlan"],
  abbr: "app",
  defName: "app-shop-web",
  arm: "Microsoft.Web/sites",
  identity: !0,
  privateLink: "sites",
  desc: "Fully managed hosting for web apps and APIs (.NET, Node, Python, Java, PHP or containers). Built-in TLS, scaling, slots and deployment.",
  hint: "A web app runs on an App Service plan. Drop an App Service plan into the resource group first, then put the web app inside the plan.",
  fields: [
    N(
      "runtime",
      "Runtime",
      [
        "NODE:22-lts",
        "NODE:20-lts",
        "DOTNETCORE:8.0",
        "PYTHON:3.12",
        "JAVA:21-java21",
        "PHP:8.3",
        "Container image",
      ],
      "NODE:22-lts",
    ),
    q("httpsOnly", "HTTPS only", !0),
    pe,
    q(
      "slots",
      "Staging slot",
      !1,
      "Deploy to a staging slot, then swap with no downtime (Standard tier and up).",
    ),
    Ae,
  ],
  portal: "Azure portal → App Services → + Create → Web App.",
  cli: (e, t) =>
    `az webapp create --resource-group ${f(t.rg)} --plan ${f(t.parent)} --name ${f(e.name)} --runtime ${f(e.cfg.runtime === "Container image" ? "NODE:22-lts" : e.cfg.runtime)}${Ne(e.cfg.identity, "--assign-identity [system]")}${
      e.cfg.httpsOnly
        ? `
az webapp update --resource-group ${f(t.rg)} --name ${f(e.name)} --https-only true`
        : ""
    }`,
  aka: "app service website paas api",
});
z("functionApp", "Function app", "compute", {
  parents: ["appServicePlan", "resourceGroup"],
  abbr: "func",
  defName: "func-orders",
  arm: "Microsoft.Web/sites",
  identity: !0,
  privateLink: "sites",
  desc: "Serverless code that runs on triggers (HTTP, queue, timer, blob, events) and scales to zero on the Flex Consumption plan. Needs a storage account.",
  hint: "A function app goes in a resource group (Flex Consumption) or inside an App Service plan.",
  fields: [
    N(
      "runtime",
      "Runtime",
      ["node", "dotnet-isolated", "python", "java", "powershell"],
      "node",
    ),
    N(
      "hosting",
      "Hosting",
      ["Flex Consumption", "Premium (EP1)", "App Service plan"],
      "Flex Consumption",
    ),
    pe,
    Ae,
  ],
  portal: "Azure portal → Function App → + Create.",
  cli: (e, t) =>
    t.parentType === "appServicePlan"
      ? `az functionapp create --resource-group ${f(t.rg)} --name ${f(e.name)} --plan ${f(t.parent)} --storage-account <storage-account> --runtime ${e.cfg.runtime} --functions-version 4${Ne(e.cfg.identity, "--assign-identity [system]")}`
      : `az functionapp create --resource-group ${f(t.rg)} --name ${f(e.name)} --flexconsumption-location ${t.region} --storage-account <storage-account> --runtime ${e.cfg.runtime}${Ne(e.cfg.identity, "--assign-identity [system]")}`,
  aka: "serverless azure functions trigger",
});
z("staticWebApp", "Static Web App", "compute", {
  parents: ["resourceGroup"],
  abbr: "stapp",
  defName: "stapp-site",
  arm: "Microsoft.Web/staticSites",
  privateLink: "staticSites",
  desc: "Global hosting for static front ends (React, Angular, Vue) built straight from GitHub or Azure DevOps, with optional API functions.",
  hint: "A Static Web App goes inside a resource group.",
  fields: [N("sku", "Plan", ["Free", "Standard"], "Free")],
  portal: "Azure portal → Static Web Apps → + Create.",
  cli: (e, t) =>
    `az staticwebapp create --resource-group ${f(t.rg)} --name ${f(e.name)} --location ${t.region} --sku ${e.cfg.sku}`,
  aka: "spa frontend react jamstack",
});
z("logicApp", "Logic App", "integration", {
  parents: ["resourceGroup"],
  abbr: "logic",
  defName: "logic-orders",
  arm: "Microsoft.Logic/workflows",
  identity: !0,
  desc: "Low-code workflows with 1,400+ connectors (Office 365, SAP, Salesforce, Service Bus…) triggered by events or schedules.",
  hint: "A Logic App goes inside a resource group.",
  fields: [N("plan", "Plan", ["Consumption", "Standard"], "Consumption"), Ae],
  portal: "Azure portal → Logic apps → + Add.",
  aka: "workflow integration low code",
});
z("aks", "AKS cluster", "containers", {
  parents: ["subnet", "resourceGroup"],
  abbr: "aks",
  defName: "aks-shop",
  arm: "Microsoft.ContainerService/managedClusters",
  identity: !0,
  desc: "Managed Kubernetes: Azure runs the control plane; you run node pools of VMs for your pods. Put the nodes in a subnet you choose.",
  hint: "An AKS cluster goes in a subnet (your own network) or in a resource group (AKS creates a network for you).",
  fields: [
    N(
      "tier",
      "Pricing tier",
      ["Free", "Standard", "Premium"],
      "Standard",
      "Standard adds the uptime SLA; use it for production.",
    ),
    N(
      "size",
      "Node size",
      ["Standard_D2s_v5", "Standard_D4s_v5", "Standard_D8s_v5"],
      "Standard_D4s_v5",
    ),
    ce("nodes", "Nodes", 3, 1, 1e3),
    N(
      "net",
      "Network plugin",
      ["Azure CNI Overlay", "Azure CNI (pod subnet)", "kubenet"],
      "Azure CNI Overlay",
    ),
    q("entraRbac", "Entra ID auth + Azure RBAC", !0),
    q("workloadId", "Workload identity", !0),
    _e,
  ],
  portal: "Azure portal → Kubernetes services → + Create → Kubernetes cluster.",
  cli: (e, t) =>
    `az aks create --resource-group ${f(t.rg)} --name ${f(e.name)} --tier ${e.cfg.tier.toLowerCase()} --node-count ${e.cfg.nodes} --node-vm-size ${e.cfg.size}${/Overlay/.test(e.cfg.net) ? " --network-plugin azure --network-plugin-mode overlay" : /kubenet/.test(e.cfg.net) ? " --network-plugin kubenet" : " --network-plugin azure"}${t.subnet ? ` --vnet-subnet-id <id-of-${t.subnet}>` : ""}${Ne(e.cfg.entraRbac, "--enable-aad --enable-azure-rbac")}${Ne(e.cfg.workloadId, "--enable-oidc-issuer --enable-workload-identity")}${e.cfg.zones === "zonal" ? " --zones 1 2 3" : ""} --generate-ssh-keys`,
  aka: "kubernetes k8s cluster pods",
});
z("acr", "Container registry", "containers", {
  parents: ["resourceGroup"],
  abbr: "cr",
  defName: "crshop01",
  arm: "Microsoft.ContainerRegistry/registries",
  privateLink: "registry",
  naming: "alnum5_50",
  desc: "A private Docker/OCI registry for your images and Helm charts. AKS and Container Apps pull from it with a managed identity (AcrPull role).",
  hint: "A container registry goes inside a resource group.",
  fields: [
    N(
      "sku",
      "SKU",
      ["Basic", "Standard", "Premium"],
      "Standard",
      "Premium adds private endpoints, geo-replication and content trust.",
    ),
    q("admin", "Admin user", !1, "Keep off; use Entra identities and RBAC."),
    pe,
  ],
  portal: "Azure portal → Container registries → + Create.",
  cli: (e, t) =>
    `az acr create --resource-group ${f(t.rg)} --name ${f(e.name)} --sku ${e.cfg.sku}${e.cfg.publicAccess ? "" : " --public-network-enabled false"}`,
  aka: "docker registry images acr",
});
z("containerEnv", "Container Apps environment", "containers", {
  kind: "container",
  parents: ["resourceGroup", "subnet"],
  abbr: "cae",
  defName: "cae-shop",
  arm: "Microsoft.App/managedEnvironments",
  min: [240, 110],
  desc: "The shared boundary (network, logging) for a group of container apps. Put it in your own subnet to reach private resources.",
  hint: "A Container Apps environment goes in a resource group, or in a subnet delegated to Microsoft.App/environments.",
  fields: [
    N(
      "plan",
      "Plan",
      ["Workload profiles (Consumption)", "Workload profiles (Dedicated)"],
      "Workload profiles (Consumption)",
    ),
    q("internal", "Internal only", !1),
    _e,
  ],
  portal: "Azure portal → Container Apps Environments → + Create.",
  cli: (e, t) =>
    `az containerapp env create --resource-group ${f(t.rg)} --name ${f(e.name)} --location ${t.region}${t.subnet ? ` --infrastructure-subnet-resource-id <id-of-${t.subnet}>` : ""}${e.cfg.internal ? " --internal-only" : ""}`,
  aka: "aca managed environment",
});
z("containerApp", "Container app", "containers", {
  parents: ["containerEnv"],
  abbr: "ca",
  defName: "ca-orders-api",
  arm: "Microsoft.App/containerApps",
  identity: !0,
  desc: "Run a container (API, worker, job) without managing Kubernetes. Scales on HTTP traffic or events, down to zero.",
  hint: "A container app runs inside a Container Apps environment. Drop an environment into the resource group first.",
  fields: [
    X("image", "Image", "crshop01.azurecr.io/orders-api:1.0"),
    N("ingress", "Ingress", ["External", "Internal", "None"], "External"),
    ce("min", "Min replicas", 0, 0, 300),
    ce("max", "Max replicas", 10, 1, 300),
    Ae,
  ],
  portal: "Azure portal → Container Apps → + Create.",
  cli: (e, t) =>
    `az containerapp create --resource-group ${f(t.rg)} --name ${f(e.name)} --environment ${f(t.parent)} --image ${e.cfg.image}${e.cfg.ingress !== "None" ? ` --ingress ${e.cfg.ingress.toLowerCase()} --target-port 8080` : ""} --min-replicas ${e.cfg.min} --max-replicas ${e.cfg.max}${Ne(e.cfg.identity, "--system-assigned")}`,
  aka: "aca serverless containers",
});
z("aci", "Container instance", "containers", {
  parents: ["resourceGroup", "subnet"],
  abbr: "ci",
  defName: "ci-job",
  arm: "Microsoft.ContainerInstance/containerGroups",
  identity: !0,
  desc: "Run a single container or small group on demand, billed per second. Good for jobs and quick tasks.",
  hint: "A container instance goes in a resource group or a subnet.",
  fields: [
    X("image", "Image", "mcr.microsoft.com/azuredocs/aci-helloworld"),
    ce("cpu", "CPU cores", 1, 1, 4),
    Ae,
  ],
  portal: "Azure portal → Container instances → + Create.",
  cli: (e, t) =>
    `az container create --resource-group ${f(t.rg)} --name ${f(e.name)} --image ${e.cfg.image} --cpu ${e.cfg.cpu} --memory 1.5 --os-type Linux`,
  aka: "aci docker run",
});
z("storageAccount", "Storage account", "storage", {
  kind: "container",
  parents: ["resourceGroup"],
  abbr: "st",
  defName: "stshopprod01",
  arm: "Microsoft.Storage/storageAccounts",
  min: [230, 104],
  privateLink: "blob",
  naming: "storage",
  identity: !0,
  desc: "Durable cloud storage: blobs (files/objects), file shares, queues and tables, under one globally unique name.",
  hint: "A storage account goes inside a resource group.",
  fields: [
    N("perf", "Performance", ["Standard", "Premium"], "Standard"),
    N(
      "redundancy",
      "Redundancy",
      ["LRS", "ZRS", "GRS", "GZRS", "RA-GZRS"],
      "ZRS",
      "LRS: 3 copies in one datacenter. ZRS: across 3 zones. GRS/GZRS: plus a copy in the paired region.",
    ),
    q("hns", "Hierarchical namespace (Data Lake Gen2)", !1),
    q(
      "blobPublic",
      "Allow anonymous blob access",
      !1,
      "Keep off unless you serve public files.",
    ),
    q(
      "sharedKey",
      "Allow storage account key access",
      !1,
      "Turn off so only Entra identities (RBAC) can get in.",
    ),
    pe,
  ],
  portal: "Azure portal → Storage accounts → + Create.",
  cli: (e, t) =>
    `az storage account create --resource-group ${f(t.rg)} --name ${f(e.name)} --location ${t.region} --sku ${e.cfg.perf}_${e.cfg.redundancy === "RA-GZRS" ? "RAGZRS" : e.cfg.redundancy} --kind StorageV2 --min-tls-version TLS1_2 --allow-blob-public-access ${!!e.cfg.blobPublic} --allow-shared-key-access ${!!e.cfg.sharedKey}${e.cfg.hns ? " --enable-hierarchical-namespace true" : ""}${e.cfg.publicAccess ? "" : " --public-network-access Disabled"}`,
  aka: "blob files storage account adls data lake",
});
z("blobContainer", "Blob container", "storage", {
  parents: ["storageAccount"],
  defName: "images",
  arm: "blobServices/containers",
  desc: "A folder-like container of blobs (files) inside a storage account.",
  hint: "A blob container lives inside a storage account. Drop a Storage account into the resource group first.",
  fields: [
    N("tier", "Default access tier", ["Hot", "Cool", "Cold", "Archive"], "Hot"),
  ],
  portal: "Open the storage account → Data storage → Containers → + Container.",
  cli: (e, t) =>
    `az storage container create --account-name ${f(t.parent)} --name ${f(e.name)} --auth-mode login`,
  aka: "blob bucket files",
});
z("fileShare", "File share", "storage", {
  parents: ["storageAccount"],
  defName: "share",
  arm: "fileServices/shares",
  desc: "An SMB/NFS file share you can mount from Windows, Linux or macOS, in the cloud or on-premises.",
  hint: "A file share lives inside a storage account.",
  fields: [ce("quota", "Quota (GiB)", 100, 1, 102400)],
  portal:
    "Open the storage account → Data storage → File shares → + File share.",
  cli: (e, t) =>
    `az storage share-rm create --resource-group ${f(t.rg)} --storage-account ${f(t.parent)} --name ${f(e.name)} --quota ${e.cfg.quota}`,
  aka: "smb nfs azure files",
});
z("queue", "Storage queue", "storage", {
  parents: ["storageAccount"],
  defName: "orders",
  arm: "queueServices/queues",
  desc: "A simple, cheap message queue inside a storage account. For advanced messaging use Service Bus.",
  hint: "A storage queue lives inside a storage account.",
  portal: "Open the storage account → Data storage → Queues → + Queue.",
  cli: (e, t) =>
    `az storage queue create --account-name ${f(t.parent)} --name ${f(e.name)} --auth-mode login`,
  aka: "message",
});
z("table", "Storage table", "storage", {
  parents: ["storageAccount"],
  defName: "sessions",
  arm: "tableServices/tables",
  desc: "A schemaless key/value NoSQL store inside a storage account.",
  hint: "A table lives inside a storage account.",
  portal: "Open the storage account → Data storage → Tables → + Table.",
  cli: (e, t) =>
    `az storage table create --account-name ${f(t.parent)} --name ${f(e.name)} --auth-mode login`,
  aka: "nosql key value",
});
z("recoveryVault", "Recovery Services vault", "storage", {
  parents: ["resourceGroup"],
  abbr: "rsv",
  defName: "rsv-backup",
  arm: "Microsoft.RecoveryServices/vaults",
  noTraffic: !0,
  desc: "Backs up VMs, SQL in VMs and file shares on a schedule, and replicates VMs to another region for disaster recovery (Site Recovery).",
  hint: "A Recovery Services vault goes inside a resource group, then connect it to what it protects.",
  connectHint:
    "A Recovery Services vault backs up VMs, file shares and databases. Connect it to one of those.",
  fields: [
    N("redundancy", "Backup storage", ["GRS", "ZRS", "LRS"], "GRS"),
    q("softDelete", "Soft delete", !0),
  ],
  portal: "Azure portal → Recovery Services vaults → + Create.",
  cli: (e, t) =>
    `az backup vault create --resource-group ${f(t.rg)} --name ${f(e.name)} --location ${t.region}`,
  aka: "backup disaster recovery asr",
});
z("sqlServer", "SQL logical server", "databases", {
  kind: "container",
  parents: ["resourceGroup"],
  abbr: "sql",
  defName: "sql-shop-prod",
  arm: "Microsoft.Sql/servers",
  min: [230, 104],
  privateLink: "sqlServer",
  identity: !0,
  desc: "The management endpoint (name, firewall, sign-in) for one or more Azure SQL databases. Put databases inside it.",
  hint: "A SQL logical server goes inside a resource group.",
  fields: [
    q(
      "entraOnly",
      "Microsoft Entra-only authentication",
      !0,
      "No SQL passwords: users and apps sign in with Entra ID.",
    ),
    X("admin", "Entra admin (group)", "grp-dba"),
    pe,
  ],
  portal: "Azure portal → SQL servers → + Create.",
  cli: (e, t) =>
    `az sql server create --resource-group ${f(t.rg)} --name ${f(e.name)} --location ${t.region}${e.cfg.entraOnly ? ` --enable-ad-only-auth --external-admin-principal-type Group --external-admin-name ${f(e.cfg.admin)} --external-admin-sid <object-id-of-${e.cfg.admin}>` : " --admin-user sqladmin --admin-password <password>"}${e.cfg.publicAccess ? "" : " --enable-public-network false"}`,
  aka: "azure sql server",
});
z("sqlDb", "SQL database", "databases", {
  parents: ["sqlServer"],
  abbr: "sqldb",
  defName: "sqldb-shop",
  arm: "databases",
  desc: "A fully managed SQL Server database: backups, patching and high availability included. Pick DTU, vCore or serverless sizing.",
  hint: "An Azure SQL database lives inside a SQL logical server. Drop a SQL server into the resource group first, then put the database inside it.",
  fields: [
    N(
      "sku",
      "Compute + storage",
      [
        ["GP_S_Gen5_1", "General Purpose serverless (1 vCore)"],
        ["GP_Gen5_2", "General Purpose (2 vCores)"],
        ["BC_Gen5_2", "Business Critical (2 vCores)"],
        ["HS_Gen5_2", "Hyperscale (2 vCores)"],
        ["S0", "Standard S0 (DTU)"],
        ["Basic", "Basic (DTU)"],
      ],
      "GP_S_Gen5_1",
    ),
    q("zoneRedundant", "Zone redundant", !1),
    N("backup", "Backup storage", ["Geo", "Zone", "Local"], "Geo"),
  ],
  portal:
    "Open the SQL server → + Create database (or Azure portal → SQL databases → + Create).",
  cli: (e, t) =>
    `az sql db create --resource-group ${f(t.rg)} --server ${f(t.parent)} --name ${f(e.name)} --service-objective ${e.cfg.sku} --backup-storage-redundancy ${e.cfg.backup}${e.cfg.zoneRedundant ? " --zone-redundant true" : ""}`,
  aka: "azure sql database relational",
});
z("sqlMi", "SQL Managed Instance", "databases", {
  parents: ["subnet"],
  abbr: "sqlmi",
  defName: "sqlmi-erp",
  arm: "Microsoft.Sql/managedInstances",
  identity: !0,
  dedicated: "sqlMi",
  privateLink: "managedInstance",
  desc: "Near-100% SQL Server compatibility (Agent, cross-database queries, CLR) as a managed service, for lift-and-shift. Lives in its own delegated subnet.",
  hint: "SQL Managed Instance is injected into your network: put it in its own subnet (delegated to Microsoft.Sql/managedInstances).",
  fields: [
    N(
      "tier",
      "Service tier",
      ["General Purpose", "Business Critical"],
      "General Purpose",
    ),
    ce("vcores", "vCores", 4, 4, 128),
  ],
  portal: "Azure portal → SQL managed instances → + Create.",
  aka: "sql server lift and shift mi",
});
z("cosmos", "Azure Cosmos DB", "databases", {
  parents: ["resourceGroup"],
  abbr: "cosmos",
  defName: "cosmos-shop",
  arm: "Microsoft.DocumentDB/databaseAccounts",
  privateLink: "Sql",
  identity: !0,
  desc: "Globally distributed NoSQL database with single-digit-millisecond reads, automatic indexing and multi-region writes. Also vector search for AI apps.",
  hint: "A Cosmos DB account goes inside a resource group.",
  fields: [
    N(
      "api",
      "API",
      [
        "NoSQL",
        "MongoDB (vCore)",
        "MongoDB (RU)",
        "Cassandra",
        "Gremlin",
        "Table",
      ],
      "NoSQL",
    ),
    N(
      "capacity",
      "Capacity mode",
      ["Serverless", "Provisioned (autoscale)"],
      "Serverless",
    ),
    N(
      "consistency",
      "Default consistency",
      [
        "Session",
        "Strong",
        "Bounded Staleness",
        "Consistent Prefix",
        "Eventual",
      ],
      "Session",
    ),
    q(
      "localAuth",
      "Key-based auth",
      !1,
      "Turn off so apps use Entra ID and data-plane roles.",
    ),
    pe,
  ],
  portal: "Azure portal → Azure Cosmos DB → + Create.",
  cli: (e, t) =>
    `az cosmosdb create --resource-group ${f(t.rg)} --name ${f(e.name)}${/Mongo/.test(e.cfg.api) ? " --kind MongoDB" : ""} --default-consistency-level ${e.cfg.consistency.replace(/\s/g, "")}${e.cfg.capacity === "Serverless" ? " --capabilities EnableServerless" : ""}${e.cfg.localAuth ? "" : " --disable-local-auth true"}${e.cfg.publicAccess ? "" : " --public-network-access Disabled"}`,
  aka: "nosql document mongodb global",
});
z("postgres", "PostgreSQL flexible server", "databases", {
  parents: ["resourceGroup"],
  abbr: "psql",
  defName: "psql-shop",
  arm: "Microsoft.DBforPostgreSQL/flexibleServers",
  privateLink: "postgresqlServer",
  desc: "Managed PostgreSQL with zone-redundant high availability, automatic backups and extensions such as pgvector.",
  hint: "A PostgreSQL flexible server goes inside a resource group.",
  fields: [
    N(
      "tier",
      "Compute tier",
      [
        ["Burstable", "Burstable (B1ms)"],
        ["GeneralPurpose", "General Purpose (D2ds_v5)"],
        ["MemoryOptimized", "Memory Optimized (E2ds_v5)"],
      ],
      "Burstable",
    ),
    N("version", "Version", ["17", "16", "15"], "16"),
    q("ha", "Zone-redundant HA", !1),
    pe,
  ],
  portal:
    "Azure portal → Azure Database for PostgreSQL flexible servers → + Create.",
  cli: (e, t) =>
    `az postgres flexible-server create --resource-group ${f(t.rg)} --name ${f(e.name)} --location ${t.region} --tier ${e.cfg.tier} --sku-name ${e.cfg.tier === "Burstable" ? "Standard_B1ms" : e.cfg.tier === "GeneralPurpose" ? "Standard_D2ds_v5" : "Standard_E2ds_v5"} --version ${e.cfg.version}${e.cfg.ha ? " --high-availability ZoneRedundant" : ""}`,
  aka: "postgres pg open source relational",
});
z("mysql", "MySQL flexible server", "databases", {
  parents: ["resourceGroup"],
  abbr: "mysql",
  defName: "mysql-shop",
  arm: "Microsoft.DBforMySQL/flexibleServers",
  privateLink: "mysqlServer",
  desc: "Managed MySQL with high availability, backups and read replicas.",
  hint: "A MySQL flexible server goes inside a resource group.",
  fields: [
    N(
      "tier",
      "Compute tier",
      [
        ["Burstable", "Burstable (B1ms)"],
        ["GeneralPurpose", "General Purpose (D2ds_v4)"],
      ],
      "Burstable",
    ),
    q("ha", "Zone-redundant HA", !1),
    pe,
  ],
  portal:
    "Azure portal → Azure Database for MySQL flexible servers → + Create.",
  cli: (e, t) =>
    `az mysql flexible-server create --resource-group ${f(t.rg)} --name ${f(e.name)} --location ${t.region} --tier ${e.cfg.tier} --sku-name ${e.cfg.tier === "Burstable" ? "Standard_B1ms" : "Standard_D2ds_v4"}${e.cfg.ha ? " --high-availability ZoneRedundant" : ""}`,
  aka: "mysql relational",
});
z("redis", "Azure Cache for Redis", "databases", {
  parents: ["resourceGroup"],
  abbr: "redis",
  defName: "redis-shop",
  arm: "Microsoft.Cache/redis",
  privateLink: "redisCache",
  desc: "In-memory cache for sessions, hot data and rate limiting, to take load off your database. (Azure Managed Redis is the newer option.)",
  hint: "A Redis cache goes inside a resource group.",
  fields: [
    N(
      "sku",
      "Tier",
      [
        ["Basic C0", "Basic C0"],
        ["Standard C1", "Standard C1"],
        ["Premium P1", "Premium P1"],
      ],
      "Standard C1",
    ),
    q("entraAuth", "Microsoft Entra authentication", !0),
    pe,
  ],
  portal: "Azure portal → Azure Cache for Redis → + Create.",
  cli: (e, t) =>
    `az redis create --resource-group ${f(t.rg)} --name ${f(e.name)} --location ${t.region} --sku ${e.cfg.sku.split(" ")[0]} --vm-size ${e.cfg.sku.split(" ")[1].toLowerCase()}`,
  aka: "cache in memory session",
});
z("apim", "API Management", "integration", {
  parents: ["resourceGroup", "subnet"],
  abbr: "apim",
  defName: "apim-shop",
  arm: "Microsoft.ApiManagement/service",
  identity: !0,
  privateLink: "Gateway",
  desc: "A gateway in front of your APIs: keys and OAuth, rate limits, caching, transformation, versioning and a developer portal. Also an AI gateway for model endpoints.",
  hint: "API Management goes in a resource group, or in a subnet when you inject it into your network.",
  fields: [
    N(
      "sku",
      "Tier",
      [
        "Developer",
        "BasicV2",
        "StandardV2",
        "PremiumV2",
        "Premium",
        "Consumption",
      ],
      "StandardV2",
    ),
    X("publisher", "Publisher email", "api@contoso.com"),
    Ae,
  ],
  portal: "Azure portal → API Management services → + Create.",
  cli: (e, t) =>
    `az apim create --resource-group ${f(t.rg)} --name ${f(e.name)} --publisher-email ${e.cfg.publisher} --publisher-name Contoso --sku-name ${e.cfg.sku}`,
  aka: "api gateway apim",
});
z("serviceBus", "Service Bus namespace", "integration", {
  parents: ["resourceGroup"],
  abbr: "sbns",
  defName: "sbns-orders",
  arm: "Microsoft.ServiceBus/namespaces",
  privateLink: "namespace",
  desc: "Enterprise messaging: queues and publish/subscribe topics with ordering, sessions, dead-lettering and transactions.",
  hint: "A Service Bus namespace goes inside a resource group.",
  fields: [
    N(
      "sku",
      "Tier",
      ["Basic", "Standard", "Premium"],
      "Standard",
      "Premium is needed for private endpoints and VNet isolation.",
    ),
    X("entities", "Queues / topics", "orders (queue)"),
    q("localAuth", "SAS key auth", !1),
  ],
  portal: "Azure portal → Service Bus → + Create.",
  cli: (e, t) =>
    `az servicebus namespace create --resource-group ${f(t.rg)} --name ${f(e.name)} --location ${t.region} --sku ${e.cfg.sku}${e.cfg.localAuth ? "" : " --disable-local-auth true"}`,
  aka: "queue topic message broker",
});
z("eventHubs", "Event Hubs namespace", "integration", {
  parents: ["resourceGroup"],
  abbr: "evhns",
  defName: "evhns-telemetry",
  arm: "Microsoft.EventHub/namespaces",
  privateLink: "namespace",
  desc: "Big-data event streaming (millions of events/second), Kafka-compatible, for telemetry, logs and clickstreams.",
  hint: "An Event Hubs namespace goes inside a resource group.",
  fields: [
    N("sku", "Tier", ["Standard", "Premium", "Basic"], "Standard"),
    ce("tu", "Throughput units", 1, 1, 40),
  ],
  portal: "Azure portal → Event Hubs → + Create.",
  cli: (e, t) =>
    `az eventhubs namespace create --resource-group ${f(t.rg)} --name ${f(e.name)} --location ${t.region} --sku ${e.cfg.sku} --capacity ${e.cfg.tu}`,
  aka: "kafka streaming telemetry",
});
z("eventGrid", "Event Grid topic", "integration", {
  parents: ["resourceGroup"],
  abbr: "evgt",
  defName: "evgt-orders",
  arm: "Microsoft.EventGrid/topics",
  privateLink: "topic",
  desc: "Reactive event routing: “a blob was uploaded”, “an order was placed” → push to functions, webhooks or queues.",
  hint: "An Event Grid topic goes inside a resource group.",
  portal: "Azure portal → Event Grid topics → + Create.",
  cli: (e, t) =>
    `az eventgrid topic create --resource-group ${f(t.rg)} --name ${f(e.name)} --location ${t.region}`,
  aka: "events pub sub webhook",
});
z("appConfig", "App Configuration", "integration", {
  parents: ["resourceGroup"],
  abbr: "appcs",
  defName: "appcs-shop",
  arm: "Microsoft.AppConfiguration/configurationStores",
  privateLink: "configurationStores",
  desc: "Central settings and feature flags for all your apps, with Key Vault references for secrets.",
  hint: "App Configuration goes inside a resource group.",
  fields: [N("sku", "Tier", ["Free", "Standard", "Premium"], "Standard")],
  portal: "Azure portal → App Configuration → + Create.",
  cli: (e, t) =>
    `az appconfig create --resource-group ${f(t.rg)} --name ${f(e.name)} --location ${t.region} --sku ${e.cfg.sku}`,
  aka: "feature flags settings",
});
z("aiFoundry", "Azure AI Foundry", "ai", {
  parents: ["resourceGroup"],
  abbr: "aif",
  defName: "aif-shop",
  arm: "Microsoft.CognitiveServices/accounts",
  identity: !0,
  privateLink: "account",
  desc: "One place to deploy models (OpenAI GPT, Llama, Mistral and more), build agents, evaluate and add safety filters. A Foundry resource holds projects.",
  hint: "An AI Foundry resource goes inside a resource group.",
  fields: [
    X("models", "Model deployments", "gpt-4.1, text-embedding-3-large"),
    q(
      "localAuth",
      "API key auth",
      !1,
      "Turn off so apps use Entra ID (Azure AI User role).",
    ),
    pe,
    Ae,
  ],
  portal:
    "ai.azure.com → Create new → Azure AI Foundry resource (or Azure portal → Azure AI Foundry → + Create).",
  cli: (e, t) =>
    `az cognitiveservices account create --resource-group ${f(t.rg)} --name ${f(e.name)} --location ${t.region} --kind AIServices --sku S0 --custom-domain ${f(e.name)} --allow-project-management`,
  aka: "ai studio foundry agents models llm",
});
z("openai", "Azure OpenAI", "ai", {
  parents: ["resourceGroup"],
  abbr: "oai",
  defName: "oai-shop",
  arm: "Microsoft.CognitiveServices/accounts",
  identity: !0,
  privateLink: "account",
  desc: "OpenAI models (GPT, embeddings, image, audio) with Azure security, private networking and content filtering.",
  hint: "An Azure OpenAI resource goes inside a resource group.",
  fields: [
    X("models", "Deployments", "gpt-4.1-mini (Standard)"),
    q("localAuth", "API key auth", !1),
    pe,
  ],
  portal: "Azure portal → Azure OpenAI → + Create.",
  cli: (e, t) =>
    `az cognitiveservices account create --resource-group ${f(t.rg)} --name ${f(e.name)} --location ${t.region} --kind OpenAI --sku S0 --custom-domain ${f(e.name)}`,
  aka: "gpt llm chat embeddings",
});
z("aiSearch", "Azure AI Search", "ai", {
  parents: ["resourceGroup"],
  abbr: "srch",
  defName: "srch-shop",
  arm: "Microsoft.Search/searchServices",
  identity: !0,
  privateLink: "searchService",
  desc: "Full-text, vector and hybrid search over your content: the retrieval part of RAG (retrieval-augmented generation).",
  hint: "An AI Search service goes inside a resource group.",
  fields: [
    N("sku", "Tier", ["free", "basic", "standard", "standard2"], "basic"),
    N(
      "auth",
      "Auth",
      ["Role-based (Entra)", "Keys and roles", "API keys"],
      "Role-based (Entra)",
    ),
    pe,
  ],
  portal: "Azure portal → AI Search → + Create.",
  cli: (e, t) =>
    `az search service create --resource-group ${f(t.rg)} --name ${f(e.name)} --sku ${e.cfg.sku} --location ${t.region}`,
  aka: "vector rag index cognitive search",
});
z("aiServices", "AI services (Language, Speech, Vision)", "ai", {
  parents: ["resourceGroup"],
  abbr: "ais",
  defName: "ais-shop",
  arm: "Microsoft.CognitiveServices/accounts",
  identity: !0,
  privateLink: "account",
  desc: "Pre-built AI APIs: language (sentiment, PII, summarise), speech (speech-to-text, text-to-speech), vision, translator and content safety.",
  hint: "An AI services resource goes inside a resource group.",
  fields: [
    N(
      "kind",
      "Service",
      [
        "Multi-service (AIServices)",
        "Language",
        "Speech",
        "Computer Vision",
        "Translator",
        "Content Safety",
      ],
      "Multi-service (AIServices)",
    ),
  ],
  portal: "Azure portal → Azure AI services → + Create.",
  cli: (e, t) =>
    `az cognitiveservices account create --resource-group ${f(t.rg)} --name ${f(e.name)} --location ${t.region} --kind ${{ "Multi-service (AIServices)": "AIServices", Language: "TextAnalytics", Speech: "SpeechServices", "Computer Vision": "ComputerVision", Translator: "TextTranslation", "Content Safety": "ContentSafety" }[e.cfg.kind]} --sku S0`,
  aka: "cognitive services speech vision language",
});
z("docIntel", "Document Intelligence", "ai", {
  parents: ["resourceGroup"],
  abbr: "di",
  defName: "di-invoices",
  arm: "Microsoft.CognitiveServices/accounts",
  privateLink: "account",
  desc: "Extracts text, tables and fields from invoices, receipts, IDs and forms (prebuilt or custom models).",
  hint: "Document Intelligence goes inside a resource group.",
  portal: "Azure portal → Document intelligences → + Create.",
  cli: (e, t) =>
    `az cognitiveservices account create --resource-group ${f(t.rg)} --name ${f(e.name)} --location ${t.region} --kind FormRecognizer --sku S0`,
  aka: "ocr form recognizer invoices",
});
z("mlWorkspace", "Machine Learning workspace", "ai", {
  parents: ["resourceGroup"],
  abbr: "mlw",
  defName: "mlw-shop",
  arm: "Microsoft.MachineLearningServices/workspaces",
  identity: !0,
  privateLink: "amlworkspace",
  desc: "Train, track, register and deploy your own ML models with pipelines, compute clusters and managed endpoints (MLOps).",
  hint: "A Machine Learning workspace goes inside a resource group.",
  portal: "Azure portal → Azure Machine Learning → + Create.",
  cli: (e, t) =>
    `az ml workspace create --resource-group ${f(t.rg)} --name ${f(e.name)} --location ${t.region}`,
  aka: "mlops training model aml",
});
z("dataFactory", "Data Factory", "analytics", {
  parents: ["resourceGroup"],
  abbr: "adf",
  defName: "adf-shop",
  arm: "Microsoft.DataFactory/factories",
  identity: !0,
  privateLink: "dataFactory",
  desc: "Data integration (ETL/ELT): copy and transform data between 90+ sources on schedules or triggers.",
  hint: "Data Factory goes inside a resource group.",
  portal: "Azure portal → Data factories → + Create.",
  aka: "etl elt pipelines adf",
});
z("synapse", "Synapse workspace", "analytics", {
  parents: ["resourceGroup"],
  abbr: "synw",
  defName: "synw-shop",
  arm: "Microsoft.Synapse/workspaces",
  identity: !0,
  desc: "Analytics workspace with SQL pools, Spark and pipelines over a data lake. (Microsoft Fabric is the newer path.)",
  hint: "A Synapse workspace goes inside a resource group.",
  portal: "Azure portal → Azure Synapse Analytics → + Create.",
  aka: "data warehouse spark",
});
z("databricks", "Azure Databricks", "analytics", {
  parents: ["resourceGroup"],
  abbr: "dbw",
  defName: "dbw-shop",
  arm: "Microsoft.Databricks/workspaces",
  desc: "Apache Spark lakehouse platform for data engineering, analytics and ML.",
  hint: "A Databricks workspace goes inside a resource group.",
  fields: [N("sku", "Tier", ["premium", "standard"], "premium")],
  portal: "Azure portal → Azure Databricks → + Create.",
  aka: "spark lakehouse",
});
z("fabric", "Microsoft Fabric capacity", "analytics", {
  parents: ["resourceGroup"],
  abbr: "fc",
  defName: "fcshop",
  arm: "Microsoft.Fabric/capacities",
  desc: "Capacity for Microsoft Fabric: OneLake, data engineering, warehousing, real-time analytics and Power BI in one SaaS platform.",
  hint: "A Fabric capacity goes inside a resource group.",
  fields: [N("sku", "SKU", ["F2", "F4", "F8", "F16", "F64"], "F2")],
  portal: "Azure portal → Microsoft Fabric → + Create.",
  aka: "onelake power bi lakehouse",
});
z("streamAnalytics", "Stream Analytics job", "analytics", {
  parents: ["resourceGroup"],
  abbr: "asa",
  defName: "asa-telemetry",
  arm: "Microsoft.StreamAnalytics/streamingjobs",
  identity: !0,
  desc: "Real-time SQL-like queries over streams from Event Hubs or IoT Hub, writing results to databases, storage or Power BI.",
  hint: "A Stream Analytics job goes inside a resource group.",
  portal: "Azure portal → Stream Analytics jobs → + Create.",
  aka: "real time streaming",
});
z("keyVault", "Key Vault", "security", {
  parents: ["resourceGroup"],
  abbr: "kv",
  defName: "kv-shop-prod",
  arm: "Microsoft.KeyVault/vaults",
  privateLink: "vault",
  naming: "keyvault",
  desc: "Safe storage for secrets, keys and certificates. Apps read them with their managed identity, so no secret lives in code or config.",
  hint: "A Key Vault goes inside a resource group.",
  fields: [
    N(
      "sku",
      "Tier",
      ["standard", "premium"],
      "standard",
      "Premium adds HSM-protected keys.",
    ),
    q(
      "rbac",
      "Azure RBAC permission model",
      !0,
      "Use roles like Key Vault Secrets User instead of access policies.",
    ),
    q(
      "purge",
      "Purge protection",
      !0,
      "Deleted vaults/secrets cannot be destroyed during the retention period.",
    ),
    pe,
  ],
  portal: "Azure portal → Key vaults → + Create.",
  cli: (e, t) =>
    `az keyvault create --resource-group ${f(t.rg)} --name ${f(e.name)} --location ${t.region} --sku ${e.cfg.sku} --enable-rbac-authorization ${!!e.cfg.rbac}${e.cfg.purge ? " --enable-purge-protection true" : ""}${e.cfg.publicAccess ? "" : " --public-network-access Disabled"}`,
  aka: "secrets keys certificates kv",
});
z("sentinel", "Microsoft Sentinel", "security", {
  parents: ["resourceGroup"],
  defName: "Sentinel",
  noTraffic: !0,
  desc: "Cloud SIEM/SOAR on top of a Log Analytics workspace: collects security signals, detects threats and automates response.",
  hint: "Sentinel is turned on for a Log Analytics workspace in a resource group.",
  connectHint:
    "Sentinel runs on a Log Analytics workspace. Connect it to the workspace.",
  portal:
    "Azure portal → Microsoft Sentinel → + Create → pick a Log Analytics workspace.",
  aka: "siem soar soc security",
});
z("logAnalytics", "Log Analytics workspace", "monitoring", {
  parents: ["resourceGroup"],
  abbr: "log",
  defName: "log-shop-prod",
  arm: "Microsoft.OperationalInsights/workspaces",
  desc: "Central store for logs and metrics from all your resources, queried with KQL. Connect resources to it with diagnostic settings.",
  hint: "A Log Analytics workspace goes inside a resource group.",
  fields: [ce("retention", "Retention (days)", 30, 30, 730)],
  portal: "Azure portal → Log Analytics workspaces → + Create.",
  cli: (e, t) =>
    `az monitor log-analytics workspace create --resource-group ${f(t.rg)} --workspace-name ${f(e.name)} --location ${t.region} --retention-time ${e.cfg.retention}`,
  aka: "logs kql monitor la",
});
z("appInsights", "Application Insights", "monitoring", {
  parents: ["resourceGroup"],
  abbr: "appi",
  defName: "appi-shop",
  arm: "Microsoft.Insights/components",
  desc: "Application performance monitoring: requests, dependencies, failures and distributed traces (OpenTelemetry), stored in a Log Analytics workspace.",
  hint: "Application Insights goes inside a resource group.",
  portal:
    "Azure portal → Application Insights → + Create (pick the Log Analytics workspace).",
  cli: (e, t) =>
    `az monitor app-insights component create --resource-group ${f(t.rg)} --app ${f(e.name)} --location ${t.region} --workspace <log-analytics-workspace-id>`,
  aka: "apm tracing telemetry opentelemetry",
});
z("actionGroup", "Action group", "monitoring", {
  parents: ["resourceGroup"],
  abbr: "ag",
  defName: "ag-oncall",
  arm: "Microsoft.Insights/actionGroups",
  noTraffic: !0,
  desc: "Who to notify and what to run when an alert fires: email, SMS, Teams webhook, Logic App, Function or ITSM.",
  hint: "An action group goes inside a resource group.",
  connectHint:
    "An action group is triggered by alerts. Connect an alert rule to it.",
  fields: [X("email", "Notify", "oncall@contoso.com")],
  portal: "Azure portal → Monitor → Alerts → Action groups → + Create.",
  cli: (e, t) =>
    `az monitor action-group create --resource-group ${f(t.rg)} --name ${f(e.name)} --short-name ${f(e.name.slice(0, 12))} --action email oncall ${e.cfg.email}`,
  aka: "notify pager email",
});
z("alertRule", "Alert rule", "monitoring", {
  parents: ["resourceGroup"],
  abbr: "alert",
  defName: "alert-high-cpu",
  arm: "Microsoft.Insights/metricAlerts",
  noTraffic: !0,
  desc: "Watches a metric or log query (CPU > 80%, 5xx errors, failed sign-ins) and fires an action group.",
  hint: "An alert rule goes inside a resource group.",
  connectHint:
    "An alert rule watches a resource and notifies an action group. Connect it to an action group, or connect the watched resource to it.",
  fields: [
    X("condition", "Condition", "Avg CPU > 80% for 5 min"),
    N(
      "sev",
      "Severity",
      ["Sev 0 (critical)", "Sev 1", "Sev 2", "Sev 3", "Sev 4"],
      "Sev 2",
    ),
  ],
  portal: "Azure portal → Monitor → Alerts → + Create → Alert rule.",
  aka: "alarm notification metric",
});
const vt =
  "is outside your Azure tenant. Drop it on the empty board, outside the tenant box.";
z("internet", "Internet users", "external", {
  parents: ["root"],
  defName: "Customers",
  external: !0,
  desc: "People and devices on the public internet: your customers. Draw traffic from here to your entry point (Front Door, Application Gateway, or an app).",
  hint: `Internet users ${vt}`,
  aka: "customers clients browser public",
});
z("onprem", "On-premises network", "external", {
  parents: ["root"],
  defName: "Head office",
  external: !0,
  desc: "Your existing datacenter or office network, connected to Azure through a VPN gateway or ExpressRoute.",
  hint: `An on-premises network ${vt}`,
  fields: [X("ranges", "Address ranges", "192.168.0.0/16")],
  aka: "datacenter office hybrid",
});
z("cicd", "CI/CD pipeline", "external", {
  parents: ["root"],
  defName: "GitHub Actions",
  external: !0,
  desc: "Your build and release pipeline (GitHub Actions or Azure DevOps). It deploys with a service principal or workload identity federation.",
  hint: `A CI/CD pipeline ${vt}`,
  fields: [
    N(
      "tool",
      "Tool",
      ["GitHub Actions", "Azure DevOps Pipelines", "GitLab CI"],
      "GitHub Actions",
    ),
  ],
  aka: "github devops deploy pipeline",
});
z("saas", "External service / API", "external", {
  parents: ["root"],
  defName: "Payment provider",
  external: !0,
  desc: "A third-party API your solution calls, such as payments, email or CRM.",
  hint: `An external service ${vt}`,
  aka: "third party api stripe",
});
const Ee = Object.fromEntries(Bt.map((e) => [e.id, { fields: [], ...e }])),
  It = Bt.map((e) => Ee[e.id]),
  ne = {
    traffic: {
      name: "Network traffic",
      short: "Connects to",
      color: "#0e8f80",
      dash: "",
      desc: "Requests flow from one to the other (HTTP, SQL, AMQP…).",
    },
    rbac: {
      name: "Role assignment (RBAC)",
      short: "Role",
      color: "#7c3aed",
      dash: "6 4",
      desc: "Gives an identity a role on a scope: what it may do there.",
    },
    attach: {
      name: "Uses managed identity",
      short: "Identity",
      color: "#c98a00",
      dash: "3 4",
      desc: "The resource signs in to Azure as this user-assigned managed identity.",
    },
    member: {
      name: "Group membership",
      short: "Member of",
      color: "#2f6bd8",
      dash: "2 4",
      desc: "The user or identity is a member of the group, so it gets the group’s roles.",
    },
    associate: {
      name: "Associated with",
      short: "Attached",
      color: "#64748b",
      dash: "1 4",
      desc: "One resource is attached to the other (NSG on a subnet, public IP on a gateway…).",
    },
    privateLink: {
      name: "Private endpoint",
      short: "Private link",
      color: "#1d6fe0",
      dash: "8 3 2 3",
      desc: "The private endpoint gives this service a private IP inside your subnet.",
    },
    peering: {
      name: "VNet peering",
      short: "Peering",
      color: "#16a34a",
      dash: "",
      desc: "The two virtual networks can reach each other privately over the Microsoft backbone.",
    },
    integration: {
      name: "VNet integration",
      short: "VNet integration",
      color: "#0b84c6",
      dash: "5 3",
      desc: "The app’s outbound calls go through this subnet, so it can reach private resources.",
    },
    monitor: {
      name: "Sends logs & metrics",
      short: "Diagnostics",
      color: "#d97706",
      dash: "2 3",
      desc: "Diagnostic settings send this resource’s logs and metrics to the workspace.",
    },
  },
  ee = ["Reader", "Contributor", "Owner", "User Access Administrator"],
  cn = {
    _scope: [
      "Reader",
      "Contributor",
      "Owner",
      "User Access Administrator",
      "Role Based Access Control Administrator",
      "Cost Management Reader",
      "Security Reader",
      "Monitoring Reader",
    ],
    storageAccount: [
      "Storage Blob Data Reader",
      "Storage Blob Data Contributor",
      "Storage Blob Data Owner",
      "Storage Queue Data Contributor",
      "Storage Table Data Contributor",
      "Storage File Data SMB Share Contributor",
      ...ee,
    ],
    blobContainer: [
      "Storage Blob Data Reader",
      "Storage Blob Data Contributor",
      "Storage Blob Data Owner",
    ],
    queue: [
      "Storage Queue Data Message Sender",
      "Storage Queue Data Message Processor",
      "Storage Queue Data Contributor",
    ],
    table: ["Storage Table Data Reader", "Storage Table Data Contributor"],
    fileShare: [
      "Storage File Data SMB Share Reader",
      "Storage File Data SMB Share Contributor",
    ],
    keyVault: [
      "Key Vault Secrets User",
      "Key Vault Secrets Officer",
      "Key Vault Crypto User",
      "Key Vault Certificate User",
      "Key Vault Certificates Officer",
      "Key Vault Reader",
      "Key Vault Administrator",
    ],
    acr: ["AcrPull", "AcrPush", "AcrDelete", ...ee],
    aks: [
      "Azure Kubernetes Service RBAC Reader",
      "Azure Kubernetes Service RBAC Writer",
      "Azure Kubernetes Service RBAC Admin",
      "Azure Kubernetes Service RBAC Cluster Admin",
      "Azure Kubernetes Service Cluster User Role",
      ...ee,
    ],
    sqlServer: [
      "SQL DB Contributor",
      "SQL Server Contributor",
      "SQL Security Manager",
      ...ee,
    ],
    sqlDb: ["SQL DB Contributor", ...ee],
    cosmos: [
      "Cosmos DB Built-in Data Reader",
      "Cosmos DB Built-in Data Contributor",
      "Cosmos DB Account Reader Role",
      "DocumentDB Account Contributor",
    ],
    serviceBus: [
      "Azure Service Bus Data Sender",
      "Azure Service Bus Data Receiver",
      "Azure Service Bus Data Owner",
      ...ee,
    ],
    eventHubs: [
      "Azure Event Hubs Data Sender",
      "Azure Event Hubs Data Receiver",
      "Azure Event Hubs Data Owner",
      ...ee,
    ],
    eventGrid: ["EventGrid Data Sender", "EventGrid Contributor"],
    appConfig: [
      "App Configuration Data Reader",
      "App Configuration Data Owner",
    ],
    openai: [
      "Cognitive Services OpenAI User",
      "Cognitive Services OpenAI Contributor",
      "Cognitive Services User",
    ],
    aiFoundry: [
      "Azure AI User",
      "Azure AI Developer",
      "Cognitive Services OpenAI User",
      "Azure AI Account Owner",
    ],
    aiServices: [
      "Cognitive Services User",
      "Cognitive Services Speech User",
      "Cognitive Services Language Reader",
    ],
    docIntel: ["Cognitive Services User"],
    aiSearch: [
      "Search Index Data Reader",
      "Search Index Data Contributor",
      "Search Service Contributor",
    ],
    mlWorkspace: ["AzureML Data Scientist", "AzureML Compute Operator", ...ee],
    vm: [
      "Virtual Machine User Login",
      "Virtual Machine Administrator Login",
      "Virtual Machine Contributor",
      ...ee,
    ],
    vmss: [
      "Virtual Machine User Login",
      "Virtual Machine Administrator Login",
      "Virtual Machine Contributor",
    ],
    webApp: ["Website Contributor", ...ee],
    functionApp: ["Website Contributor", ...ee],
    appServicePlan: ["Web Plan Contributor", ...ee],
    vnet: ["Network Contributor", ...ee],
    subnet: ["Network Contributor", "Reader"],
    logAnalytics: [
      "Log Analytics Reader",
      "Log Analytics Contributor",
      "Monitoring Reader",
    ],
    appInsights: [
      "Monitoring Reader",
      "Monitoring Contributor",
      "Application Insights Component Contributor",
    ],
    dataFactory: ["Data Factory Contributor", ...ee],
    redis: ["Redis Cache Contributor", ...ee],
    postgres: ee,
    mysql: ee,
    apim: [
      "API Management Service Reader Role",
      "API Management Service Contributor",
    ],
    managedIdentity: [
      "Managed Identity Operator",
      "Managed Identity Contributor",
    ],
  },
  Sn = (e) =>
    cn[e] ||
    (["mgmtGroup", "subscription", "resourceGroup"].includes(e)
      ? cn._scope
      : ee),
  Ge = {
    storageAccount: "Storage Blob Data Contributor",
    blobContainer: "Storage Blob Data Contributor",
    queue: "Storage Queue Data Contributor",
    keyVault: "Key Vault Secrets User",
    acr: "AcrPull",
    cosmos: "Cosmos DB Built-in Data Contributor",
    serviceBus: "Azure Service Bus Data Sender",
    eventHubs: "Azure Event Hubs Data Sender",
    openai: "Cognitive Services OpenAI User",
    aiFoundry: "Azure AI User",
    aiSearch: "Search Index Data Reader",
    appConfig: "App Configuration Data Reader",
    aiServices: "Cognitive Services User",
    docIntel: "Cognitive Services User",
    eventGrid: "EventGrid Data Sender",
  },
  zn = {
    blob: "privatelink.blob.core.windows.net",
    sqlServer: "privatelink.database.windows.net",
    vault: "privatelink.vaultcore.azure.net",
    Sql: "privatelink.documents.azure.com",
    sites: "privatelink.azurewebsites.net",
    registry: "privatelink.azurecr.io",
    account: "privatelink.cognitiveservices.azure.com",
    searchService: "privatelink.search.windows.net",
    namespace: "privatelink.servicebus.windows.net",
    redisCache: "privatelink.redis.cache.windows.net",
    postgresqlServer: "privatelink.postgres.database.azure.com",
    mysqlServer: "privatelink.mysql.database.azure.com",
    configurationStores: "privatelink.azconfig.io",
    topic: "privatelink.eventgrid.azure.net",
    Gateway: "privatelink.azure-api.net",
    amlworkspace: "privatelink.api.azureml.ms",
    dataFactory: "privatelink.datafactory.azure.net",
    staticSites: "privatelink.azurestaticapps.net",
    managedInstance: "privatelink.<dns-zone>.database.windows.net",
  },
  Cn = (e) => {
    var t;
    return Object.fromEntries(
      (((t = Ee[e]) == null ? void 0 : t.fields) || []).map((s) => [
        s.k,
        s.def,
      ]),
    );
  },
  ln = {
    diamond: "M12 2.8 21 12l-9 9.2L3 12z M12 7.5 16.5 12 12 16.5 7.5 12z",
    tree: "M9.5 3.5h5v4h-5z M3.5 16.5h5v4h-5z M15.5 16.5h5v4h-5z M12 7.5V12 M6 16.5V12h12v4.5",
    key: "M14.5 3.5a6 6 0 1 1-4.2 10.3 M10.3 13.8 3.5 20.5 M6 18l2.2 2.2 M8.2 15.8l2 2 M16 8a.6.6 0 1 0 0 .1",
    cube: "M4 6.5 12 3l8 3.5v11L12 21l-8-3.5z M4 6.5l8 3.5 8-3.5 M12 10v11",
    brackets: "M7 4H4v16h3 M17 4h3v16h-3 M12 7.5l4 2.2v4.6L12 16.5 8 14.3V9.7z",
    user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4.5 20.5c.8-3.6 3.8-6 7.5-6s6.7 2.4 7.5 6",
    users:
      "M9 11.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z M2.8 20c.6-3.3 3.1-5.5 6.2-5.5s5.6 2.2 6.2 5.5 M16 4.8a3.3 3.3 0 0 1 0 6.4 M17.5 14.6c2 .6 3.4 2.6 3.8 5.4",
    appwin:
      "M3.5 5.5a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z M3.5 8.5h17 M9.5 13l-2.5 2.5L9.5 18 M14.5 13l2.5 2.5-2.5 2.5",
    appcheck:
      "M3.5 5.5a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z M3.5 8.5h17 M8.5 14.5l2.5 2.5 4.5-5",
    shieldcheck:
      "M12 2.8 19.5 6v5.6c0 4.6-3.1 8.3-7.5 9.6-4.4-1.3-7.5-5-7.5-9.6V6z M8.5 12l2.5 2.5 4.5-5",
    idbadge:
      "M4.5 6.5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2z M12 12.5a2.4 2.4 0 1 0 0-4.8 2.4 2.4 0 0 0 0 4.8z M8 17.5c.6-2 2.1-3 4-3s3.4 1 4 3 M9.5 2.5h5",
    doccheck: "M6 2.8h8l4.5 4.5v13.9H6z M14 2.8v4.5h4.5 M9 14l2.2 2.2L15.5 12",
    coin: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M15 8.6c-.6-1-1.7-1.6-3-1.6-1.8 0-3 .9-3 2.3 0 3.2 6 1.6 6 4.8 0 1.4-1.3 2.4-3 2.4-1.4 0-2.6-.6-3.2-1.7 M12 5.2v1.8 M12 16.6v2",
    lock: "M5.5 11h13v9.5h-13z M8 11V7.6a4 4 0 0 1 8 0V11 M12 14.5v2.5",
    shield:
      "M12 2.8 19.5 6v5.6c0 4.6-3.1 8.3-7.5 9.6-4.4-1.3-7.5-5-7.5-9.6V6z M12 6.5v11",
    vnet: "M7.5 5 3 12l4.5 7 M16.5 5 21 12l-4.5 7 M8.5 12h.1 M12 12h.1 M15.5 12h.1",
    subnet:
      "M4 4h4 M4 4v4 M20 4h-4 M20 4v4 M4 20h4 M4 20v-4 M20 20h-4 M20 20v-4 M8.5 12h.1 M12 12h.1 M15.5 12h.1",
    wall: "M3 5h18v14H3z M3 9.7h18 M3 14.3h18 M9 5v4.7 M15 5v4.7 M6 9.7v4.6 M12 9.7v4.6 M18 9.7v4.6 M9 14.3V19 M15 14.3V19",
    tag: "M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1 1 0 0 1 0 1.4l-7.3 7.3a1 1 0 0 1-1.4 0z M8 8h.1",
    signpost:
      "M12 21.5V2.5 M12 4.5h6.5l2.5 2.5-2.5 2.5H12 M12 12.5H5.5L3 15l2.5 2.5H12",
    nat: "M3 6.5h6l4 5.5 M3 17.5h6l4-5.5h8 M18 9l3 3-3 3",
    pin: "M12 21.2s-6.5-6.1-6.5-11a6.5 6.5 0 0 1 13 0c0 4.9-6.5 11-6.5 11z M12 12.6a2.4 2.4 0 1 0 0-4.8 2.4 2.4 0 0 0 0 4.8z",
    nic: "M3 7h18v10H3z M6.5 17v3 M10 17v3 M14 17v3 M17.5 17v3 M6.5 10.5h4v3h-4z M14 11h3.5",
    lb: "M12 3v5 M12 8 4.5 15.5 M12 8v7.5 M12 8l7.5 7.5 M2.8 15.5h3.4v4.5H2.8z M10.3 15.5h3.4v4.5h-3.4z M17.8 15.5h3.4v4.5h-3.4z",
    gateway:
      "M4 20.5V9l8-5.5L20 9v11.5 M8 20.5v-7h8v7 M2.5 13.5H8 M16 13.5h5.5",
    door: "M5.5 21V4.5a1.5 1.5 0 0 1 1.5-1.5h10a1.5 1.5 0 0 1 1.5 1.5V21 M3 21h18 M14.5 12.5h.1 M5.5 3l7 2.5V21",
    globearrows:
      "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M3 12h18 M12 3c2.4 2.5 3.6 5.5 3.6 9s-1.2 6.5-3.6 9c-2.4-2.5-3.6-5.5-3.6-9S9.6 5.5 12 3z",
    flamewall:
      "M3 11h18v9.5H3z M3 15.7h18 M9 11v4.7 M15 11v4.7 M6 15.7v4.8 M12 15.7v4.8 M18 15.7v4.8 M12 2.5c2 1.8 3.2 3.3 3.2 5 0 1.3-1 2.5-3.2 2.5S8.8 8.8 8.8 7.5c0-1 .5-1.9 1.4-2.7.2 1 .7 1.6 1.5 1.8-.3-1.5 0-2.8.3-4.1z",
    castle:
      "M4 21V9h3V5.5h3V9h4V5.5h3V9h3v12z M4 9V5.5 M20 9V5.5 M10 21v-5a2 2 0 0 1 4 0v5",
    tunnel:
      "M3 18V11a9 9 0 0 1 18 0v7 M7.5 18v-6.5a4.5 4.5 0 0 1 9 0V18 M2 18h20 M10.5 9.5h3v3h-3z",
    building:
      "M4 21V5l8-2.5V21 M12 8.5l8 2.5V21 M2.5 21h19 M7 8h2 M7 11.5h2 M7 15h2 M15 13h2 M15 16.5h2",
    bolt2: "M3.5 12h3.5l2.5-5 5 10 2.5-5h3.5 M2.5 12h.1 M21.5 12h.1",
    plug: "M9 3v4.5 M15 3v4.5 M6.5 7.5h11V11a5.5 5.5 0 0 1-11 0z M12 16.5v5",
    dnslock:
      "M11 20.8A9 9 0 1 1 20.8 11 M3 12h8 M12 3c2 2 3.2 4.6 3.5 7.5 M12 3C9.6 5.5 8.4 8.5 8.4 12c0 3.2 1 6 3 8.4 M14.5 16h7v5.5h-7z M16 16v-1.5a2 2 0 0 1 4 0V16",
    globe:
      "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M3.5 9h17 M3.5 15h17 M12 3c2.4 2.5 3.6 5.5 3.6 9s-1.2 6.5-3.6 9c-2.4-2.5-3.6-5.5-3.6-9S9.6 5.5 12 3z",
    shieldwave:
      "M12 2.8 19.5 6v5.6c0 4.6-3.1 8.3-7.5 9.6-4.4-1.3-7.5-5-7.5-9.6V6z M7.5 11.5c1.5-1.3 3-1.3 4.5 0s3 1.3 4.5 0 M7.5 15c1.5-1.3 3-1.3 4.5 0s3 1.3 4.5 0",
    eye: "M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
    monitor: "M3 4.5h18v12H3z M8.5 20.5h7 M12 16.5v4",
    monitors:
      "M6.5 3h14v9.5 M4.8 5.5h14v9.5 M3 8h14v9.5H3z M7 21h6 M10 17.5V21",
    grid3: "M3.5 6h5v5h-5z M9.5 13h5v5h-5z M15.5 6h5v5h-5z",
    disk: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 14.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z M17.5 6.5l-3.6 3.6",
    layers: "M12 3 21 8l-9 5-9-5z M3 12.5l9 5 9-5 M3 17l9 5 9-5",
    globewin:
      "M3.5 5.5a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z M3.5 8.5h17 M12 18a4.2 4.2 0 1 0 0-8.4 4.2 4.2 0 0 0 0 8.4z M7.8 13.8h8.4 M12 9.6c1 1.2 1.5 2.6 1.5 4.2S13 16.8 12 18c-1-1.2-1.5-2.6-1.5-4.2s.5-3 1.5-4.2",
    bolt: "M13.5 2.5 4.5 13.5H12l-1.5 8 9-11H12z",
    page: "M6 2.8h8l4.5 4.5v13.9H6z M14 2.8v4.5h4.5 M9 12.5l-1.8 1.8L9 16 M13 12.5l1.8 1.8L13 16",
    helm: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 15.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4z M12 3v5.8 M12 15.2V21 M3 12h5.8 M15.2 12H21 M5.6 5.6l4.1 4.1 M14.3 14.3l4.1 4.1 M18.4 5.6l-4.1 4.1 M9.7 14.3l-4.1 4.1",
    boxes:
      "M3.5 13h7.5v7.5H3.5z M13 13h7.5v7.5H13z M8.2 3.5h7.5V11H8.2z M6 15.5v2.5 M8.5 15.5v2.5 M15.5 15.5v2.5 M18 15.5v2.5 M10.8 6v2.5 M13.2 6v2.5",
    hexes:
      "M8 3.5l3.5 2v4L8 11.5l-3.5-2v-4z M16 3.5l3.5 2v4L16 11.5l-3.5-2v-4z M12 12l3.5 2v4L12 20l-3.5-2v-4z",
    hex: "M12 2.8 20 7.4v9.2L12 21.2l-8-4.6V7.4z M12 2.8v9.2 M4 7.4l8 4.6 8-4.6",
    box: "M3.5 7.5 12 3.5l8.5 4V17L12 21l-8.5-4z M3.5 7.5 12 11.5l8.5-4 M12 11.5V21 M7.8 5.5l8.4 4",
    flow: "M3.5 4h6v5h-6z M14.5 15h6v5h-6z M3.5 15h6v5h-6z M6.5 9v6 M9.5 17.5h5 M9.5 6.5H17.5V15",
    storage:
      "M3.5 5h17v4.5h-17z M3.5 9.5h17V14h-17z M3.5 14h17v4.5h-17z M6.5 7.2h3 M6.5 11.7h3 M6.5 16.2h3",
    blob: "M7.5 10.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M16.5 10.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M7.5 19.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M16.5 19.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
    folder:
      "M3 6.5a1.5 1.5 0 0 1 1.5-1.5h5L12 7.5h7.5A1.5 1.5 0 0 1 21 9v9.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5z",
    queue: "M3.5 6h12 M3.5 12h12 M3.5 18h12 M18 9.5l3 2.5-3 2.5",
    table: "M3.5 4.5h17v15h-17z M3.5 9.5h17 M3.5 14.5h17 M9.5 4.5v15",
    safe: "M3.5 4h17v15.5h-17z M6 19.5v1.5 M18 19.5v1.5 M12 15.2a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z M12 10v1.7 M17.5 8v3.5",
    db: "M4.5 6c0-1.7 3.4-3 7.5-3s7.5 1.3 7.5 3-3.4 3-7.5 3-7.5-1.3-7.5-3z M4.5 6v12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V6 M4.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3",
    dbserver:
      "M3 4h18v6H3z M3 14h18v6H3z M6.5 7h.1 M6.5 17h.1 M10 7h7 M10 17h7",
    dbshield:
      "M3.5 5.5c0-1.4 2.9-2.5 6.5-2.5s6.5 1.1 6.5 2.5-2.9 2.5-6.5 2.5-6.5-1.1-6.5-2.5z M3.5 5.5v10c0 1.4 2.9 2.5 6.5 2.5 M16.5 5.5v4 M17.5 11.5l4 1.6v2.6c0 2.3-1.6 4.2-4 4.9-2.4-.7-4-2.6-4-4.9v-2.6z",
    orbit:
      "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M20.5 7.5c1.2 2.1-2.2 6.3-7.6 9.5S2.7 21 1.5 18.9 3.7 12.6 9.1 9.4 19.3 5.4 20.5 7.5z M17.5 3.5h.1",
    dbP: "M4.5 6c0-1.7 3.4-3 7.5-3s7.5 1.3 7.5 3-3.4 3-7.5 3-7.5-1.3-7.5-3z M4.5 6v12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V6 M10 18v-6.5h2.5a1.8 1.8 0 0 1 0 3.6H10",
    dbM: "M4.5 6c0-1.7 3.4-3 7.5-3s7.5 1.3 7.5 3-3.4 3-7.5 3-7.5-1.3-7.5-3z M4.5 6v12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V6 M8.5 18v-6.5l3.5 4 3.5-4V18",
    cachecube:
      "M12 3 20 7.5 12 12 4 7.5z M4 12l8 4.5 8-4.5 M4 16.5 12 21l8-4.5",
    apim: "M8 4.5C5.8 4.5 5.5 6 5.5 7.5v2.4c0 1-.6 2.1-2 2.1 1.4 0 2 1.1 2 2.1v2.4c0 1.5.3 3 2.5 3 M16 4.5c2.2 0 2.5 1.5 2.5 3v2.4c0 1 .6 2.1 2 2.1-1.4 0-2 1.1-2 2.1v2.4c0 1.5-.3 3-2.5 3 M9.5 12h5 M12 9.5v5",
    envelopes: "M3 7h14v10H3z M3 7l7 5.5L17 7 M7 4h14v10",
    hubin:
      "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M2.5 5.5 9.5 10 M2.5 12h6.5 M2.5 18.5 9.5 14 M15 12h6.5 M19 9.5l2.5 2.5-2.5 2.5",
    gridbolt:
      "M3.5 3.5h7v7h-7z M13.5 3.5h7v7h-7z M3.5 13.5h7v7h-7z M17.5 13l-3 4h3.5l-3 4",
    sliders: "M5 3.5v17 M12 3.5v17 M19 3.5v17 M3 15h4 M10 8h4 M17 13h4",
    sparkle:
      "M12 3c.7 4.2 2.8 6.3 7 7-4.2.7-6.3 2.8-7 7-.7-4.2-2.8-6.3-7-7 4.2-.7 6.3-2.8 7-7z M18.5 15.5c.3 1.6 1.1 2.4 2.7 2.7-1.6.3-2.4 1.1-2.7 2.7-.3-1.6-1.1-2.4-2.7-2.7 1.6-.3 2.4-1.1 2.7-2.7z",
    knot: "M12 3.5a4 4 0 0 1 3.5 6 4 4 0 0 1 2 7.5 4 4 0 0 1-7 2 4 4 0 0 1-5.5-5.5 4 4 0 0 1 1.5-6.5 4 4 0 0 1 5.5-3.5z M12 9l2.5 1.5v3L12 15l-2.5-1.5v-3z",
    searchspark:
      "M10.5 17.5a7 7 0 1 0 0-14 7 7 0 0 0 0 14z M15.5 15.5 21 21 M10.5 6.5c.3 1.9 1.3 2.9 3.2 3.2-1.9.3-2.9 1.3-3.2 3.2-.3-1.9-1.3-2.9-3.2-3.2 1.9-.3 2.9-1.3 3.2-3.2z",
    brain:
      "M9.5 4a3 3 0 0 0-5 2.5 3 3 0 0 0-1.5 5 3 3 0 0 0 1.5 5 3 3 0 0 0 5 3V4z M14.5 4a3 3 0 0 1 5 2.5 3 3 0 0 1 1.5 5 3 3 0 0 1-1.5 5 3 3 0 0 1-5 3V4z M9.5 12h-2 M14.5 12h2",
    docscan:
      "M6 2.8h8l4.5 4.5v13.9H6z M14 2.8v4.5h4.5 M3.5 13h17 M9 9h3 M9 17h6",
    flask:
      "M9.5 3h5 M10.5 3v6L4.8 18.5A1.7 1.7 0 0 0 6.3 21h11.4a1.7 1.7 0 0 0 1.5-2.5L13.5 9V3 M7.5 14.5h9",
    factory: "M3 21V11l5 3V11l5 3V11l5 3V4h3v17z M2 21h20 M7 17.5h2 M12 17.5h2",
    chartbox: "M3.5 3.5h17v17h-17z M8 16.5v-4 M12 16.5V8 M16 16.5v-6",
    stack:
      "M12 3.5 21 8l-9 4.5L3 8z M5.5 10.8 3 12l9 4.5 9-4.5-2.5-1.2 M5.5 14.8 3 16l9 4.5 9-4.5-2.5-1.2",
    fabric: "M4 4h10v10H4z M10 10h10v10H10z",
    wave: "M2.5 8c2.4-2.4 4.8-2.4 7.2 0s4.8 2.4 7.2 0 3.6-2 4.6-1 M2.5 13c2.4-2.4 4.8-2.4 7.2 0s4.8 2.4 7.2 0 3.6-2 4.6-1 M2.5 18c2.4-2.4 4.8-2.4 7.2 0s4.8 2.4 7.2 0 3.6-2 4.6-1",
    vaultkey:
      "M3.5 4h17v16h-17z M10 14.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z M12.5 12h5 M15.5 12v2",
    radar:
      "M12 21a9 9 0 1 0-9-9 M12 16.5a4.5 4.5 0 1 0-4.5-4.5 M12 12l6.5-6.5 M12 12h.1",
    logs: "M3.5 4h17v16h-17z M7 15.5v-3 M10.5 15.5v-6 M14 15.5v-4 M17.5 15.5V8",
    bulb: "M9 18h6 M10 21h4 M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.4 1.1 2.2v.5h5V16c0-.8.4-1.6 1.1-2.2A6 6 0 0 0 12 3z",
    bell: "M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2H4.5z M10 20.5a2 2 0 0 0 4 0",
    bellbang:
      "M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2H4.5z M10 20.5a2 2 0 0 0 4 0 M12 8v4 M12 14.5h.1",
    cloudusers:
      "M12 12a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4z M6 20c.6-3 3-5 6-5s5.4 2 6 5 M5 9.5a2.4 2.4 0 1 0 0-4.8 M19 9.5a2.4 2.4 0 1 1 0-4.8 M2 16.5c.3-1.8 1.4-3 3-3.5 M22 16.5c-.3-1.8-1.4-3-3-3.5",
    infinity:
      "M12 12c-2-2.8-3.7-4.2-5.5-4.2a4.2 4.2 0 0 0 0 8.4c1.8 0 3.5-1.4 5.5-4.2zm0 0c2 2.8 3.7 4.2 5.5 4.2a4.2 4.2 0 0 0 0-8.4c-1.8 0-3.5 1.4-5.5 4.2z",
    api: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M8 15V10a1.5 1.5 0 0 1 3 0v5 M8 12.5h3 M13.5 15V9h1.8a1.6 1.6 0 0 1 0 3.2h-1.8",
  },
  rr = {
    tenant: "diamond",
    mgmtGroup: "tree",
    subscription: "key",
    resourceGroup: "cube",
    user: "user",
    group: "users",
    appReg: "appwin",
    enterpriseApp: "appcheck",
    conditionalAccess: "shieldcheck",
    managedIdentity: "idbadge",
    policy: "doccheck",
    budget: "coin",
    lock: "lock",
    defender: "shield",
    vnet: "vnet",
    subnet: "subnet",
    nsg: "wall",
    asg: "tag",
    routeTable: "signpost",
    natGateway: "nat",
    publicIp: "pin",
    nic: "nic",
    lb: "lb",
    appGateway: "gateway",
    wafPolicy: "shieldwave",
    frontDoor: "door",
    trafficManager: "globearrows",
    firewall: "flamewall",
    firewallPolicy: "doccheck",
    bastion: "castle",
    vpnGateway: "tunnel",
    localGateway: "building",
    expressRoute: "bolt2",
    privateEndpoint: "plug",
    privateDnsZone: "dnslock",
    dnsZone: "globe",
    ddos: "shieldwave",
    networkWatcher: "eye",
    vm: "monitor",
    vmss: "monitors",
    availabilitySet: "grid3",
    disk: "disk",
    appServicePlan: "layers",
    webApp: "globewin",
    functionApp: "bolt",
    staticWebApp: "page",
    logicApp: "flow",
    aks: "helm",
    acr: "boxes",
    containerEnv: "hexes",
    containerApp: "hex",
    aci: "box",
    storageAccount: "storage",
    blobContainer: "blob",
    fileShare: "folder",
    queue: "queue",
    table: "table",
    recoveryVault: "safe",
    sqlServer: "dbserver",
    sqlDb: "db",
    sqlMi: "dbshield",
    cosmos: "orbit",
    postgres: "dbP",
    mysql: "dbM",
    redis: "cachecube",
    apim: "apim",
    serviceBus: "envelopes",
    eventHubs: "hubin",
    eventGrid: "gridbolt",
    appConfig: "sliders",
    aiFoundry: "sparkle",
    openai: "knot",
    aiSearch: "searchspark",
    aiServices: "brain",
    docIntel: "docscan",
    mlWorkspace: "flask",
    dataFactory: "factory",
    synapse: "chartbox",
    databricks: "stack",
    fabric: "fabric",
    streamAnalytics: "wave",
    keyVault: "vaultkey",
    sentinel: "radar",
    logAnalytics: "logs",
    appInsights: "bulb",
    actionGroup: "bell",
    alertRule: "bellbang",
    internet: "cloudusers",
    onprem: "building",
    cicd: "infinity",
    saas: "api",
  },
  Nn = (e) => ln[rr[e]] || ln.cube,
  de = 188,
  fe = 60,
  qe = 48,
  be = 16,
  O = 18,
  Re = () => "n" + Math.random().toString(36).slice(2, 9),
  D = (e) => Ee[e] || Ee.resourceGroup,
  Y = (e) => D(e).kind === "container",
  jn = new Set([
    "user",
    "group",
    "appReg",
    "enterpriseApp",
    "conditionalAccess",
  ]),
  Ue = (e) => jn.has(e),
  Le = (e) => !jn.has(e) && e !== "tenant" && !D(e).external,
  se = (e) => {
    const t = new Map(e.map((a) => [a.id, a])),
      s = new Map();
    for (const a of e) {
      const c = a.parent || null;
      (s.has(c) || s.set(c, []), s.get(c).push(a));
    }
    return { byId: t, kids: s };
  };
function nt(e, t) {
  const s = [];
  let a = t.get(e);
  for (; a && a.parent; ) ((a = t.get(a.parent)), a && s.push(a));
  return s;
}
const we = (e, t, s) => nt(e, s).find((a) => a.type === t) || null;
function rt(e, t) {
  const s = [e];
  for (let a = 0; a < s.length; a++)
    for (const c of t.get(s[a]) || []) s.push(c.id);
  return s;
}
function ar(e, t) {
  var s;
  for (let a = e; a; a = a.parent ? t.get(a.parent) : null)
    if ((s = a.cfg) != null && s.region) return a.cfg.region;
  return "eastus";
}
function ft(e, t) {
  switch (e.type) {
    case "tenant":
      return e.cfg.domain;
    case "subscription":
      return e.cfg.env;
    case "resourceGroup":
      return tt(e.cfg.region);
    case "vnet":
      return e.cfg.space + (e.cfg.region ? " · " + tt(e.cfg.region) : "");
    case "subnet":
      return e.cfg.prefix;
    case "appServicePlan":
      return `${e.cfg.sku} · ${e.cfg.os}`;
    case "storageAccount":
      return `${e.cfg.perf} ${e.cfg.redundancy}`;
    case "containerEnv":
      return e.cfg.internal ? "Internal" : "External";
    case "sqlServer":
      return e.cfg.entraOnly ? "Entra-only auth" : "SQL auth";
    default:
      return "";
  }
}
function Gt(e) {
  var c;
  const t = e.cfg || {},
    s = D(e.type),
    a = {
      vm: t.size,
      vmss: `${t.count} × ${t.size}`,
      aks: `${t.nodes} nodes · ${t.tier}`,
      webApp: t.runtime,
      functionApp: t.hosting,
      sqlDb: t.sku,
      acr: t.sku,
      keyVault: t.sku,
      cosmos: t.api,
      redis: t.sku,
      apim: t.sku,
      serviceBus: t.sku,
      appGateway: t.sku,
      firewall: t.sku,
      bastion: t.sku,
      frontDoor:
        (c = t.sku) == null ? void 0 : c.replace("_AzureFrontDoor", ""),
      postgres: t.tier,
      publicIp: t.sku,
      user: t.upn,
      policy: t.effect,
      budget: t.amount != null ? `$${t.amount}/month` : "",
      lock: t.level,
      containerApp: t.ingress + " ingress",
      conditionalAccess: t.state,
      aiSearch: t.sku,
      nsg: "",
      group: t.gtype,
      blobContainer: t.tier,
    }[e.type];
  return a ? `${s.name} · ${a}` : s.name;
}
const Ot = (e, t) => {
  const s = ft(e) || "";
  return Math.ceil(
    96 +
      Math.max(e.name.length * 8.2, D(e.type).name.length * 6.8) +
      (s ? s.length * 7 + 30 : 0),
  );
};
function Lt(e, t = {}) {
  const { kids: s } = se(e),
    a = new Map(),
    c = (v) => {
      var w;
      if (!Y(v.type)) return (a.set(v.id, { w: de, h: fe }), a.get(v.id));
      let x = 0,
        A = 0;
      for (const o of s.get(v.id) || []) {
        const g = c(o);
        o.id !== t.skip &&
          ((x = Math.max(x, o.x + g.w)), (A = Math.max(A, o.y + g.h)));
      }
      const [k, u] = D(v.type).min || [240, 120],
        i = (w = t.frozen) == null ? void 0 : w.get(v.id),
        d = {
          w: Math.max(k, Ot(v), be + x + be, (i == null ? void 0 : i.w) || 0),
          h: Math.max(u, qe + A + be, (i == null ? void 0 : i.h) || 0),
        };
      return (a.set(v.id, d), d);
    };
  for (const v of s.get(null) || []) c(v);
  const l = new Map(),
    m = (v, x, A, k) => {
      const u = a.get(v.id),
        i = { x: x + v.x, y: A + v.y, w: u.w, h: u.h, depth: k };
      l.set(v.id, i);
      for (const d of s.get(v.id) || []) m(d, i.x + be, i.y + qe, k + 1);
    };
  for (const v of s.get(null) || []) m(v, 0, 0, 0);
  return l;
}
const At = (e, t) => {
  if (!e) return { x: 0, y: 0 };
  const s = t.get(e);
  return { x: s.x + be, y: s.y + qe };
};
function Tt(e) {
  let t = 1 / 0,
    s = 1 / 0,
    a = -1 / 0,
    c = -1 / 0;
  for (const l of e.values())
    ((t = Math.min(t, l.x)),
      (s = Math.min(s, l.y)),
      (a = Math.max(a, l.x + l.w)),
      (c = Math.max(c, l.y + l.h)));
  return t === 1 / 0 ? null : { x: t, y: s, w: a - t, h: c - s };
}
function Dn(e, t, s, a = new Set()) {
  let c = null;
  for (const l of t) {
    if (!Y(l.type) || a.has(l.id)) continue;
    const m = s.get(l.id);
    m &&
      e.x >= m.x &&
      e.x <= m.x + m.w &&
      e.y >= m.y &&
      e.y <= m.y + m.h &&
      (!c || m.depth > c.d) &&
      (c = { n: l, d: m.depth });
  }
  return (c == null ? void 0 : c.n) || null;
}
function sr(e, t, s, a = new Set()) {
  for (let c = t.length - 1; c >= 0; c--) {
    const l = t[c];
    if (Y(l.type) || a.has(l.id)) continue;
    const m = s.get(l.id);
    if (m && e.x >= m.x && e.x <= m.x + m.w && e.y >= m.y && e.y <= m.y + m.h)
      return l;
  }
  return Dn(e, t, s, a);
}
const Mt = (e) =>
    (/^[aeiou]/i.test(e) && !/^(us|uni|eu)/i.test(e) ? "an " : "a ") + e,
  dn = (e) => e[0].toUpperCase() + e.slice(1),
  Je = (e) =>
    e.replace(/^(\w)(\w)/, (t, s, a) =>
      a === a.toUpperCase() ? t : s.toLowerCase() + a,
    ),
  Et = {
    AzureBastionSubnet: "Azure Bastion",
    AzureFirewallSubnet: "Azure Firewall",
    GatewaySubnet: "VPN and ExpressRoute gateways",
    AzureFirewallManagementSubnet: "Azure Firewall management",
  };
function He(e, t, s, a) {
  const c = D(e),
    l = t ? t.type : "root";
  if (!c.parents.includes(l)) {
    const m = t ? `inside ${Mt(Je(D(l).name))}` : "directly on the board";
    return { ok: !1, msg: `${dn(Mt(Je(c.name)))} can't go ${m}. ${c.hint}` };
  }
  if (l === "subnet") {
    const m = s.filter((x) => x.parent === t.id && x.id !== a);
    if (c.subnetName && t.name !== c.subnetName)
      return {
        ok: !1,
        msg: `${c.hint} This subnet is called “${t.name}”. Rename it to ${c.subnetName}, or add a new subnet with that name.`,
      };
    if (Et[t.name] && c.subnetName !== t.name)
      return {
        ok: !1,
        msg: `The subnet “${t.name}” is reserved for ${Et[t.name]}. Put the ${Je(c.name)} in a different subnet.`,
      };
    const v = m.find((x) => D(x.type).dedicated && x.type !== e);
    if (v)
      return {
        ok: !1,
        msg: `This subnet is dedicated to the ${D(v.type).name}. It can't share the subnet; use another subnet.`,
      };
    if (c.dedicated && m.some((x) => x.type !== e))
      return {
        ok: !1,
        msg: `${dn(Mt(c.name))} needs a subnet of its own, and this one already has other things in it. Add a new, empty subnet for it.`,
      };
  }
  return e === "defender" &&
    s.some(
      (m) =>
        m.parent === (t == null ? void 0 : t.id) &&
        m.type === "defender" &&
        m.id !== a,
    )
    ? {
        ok: !1,
        msg: "Defender for Cloud is already switched on for this subscription.",
      }
    : { ok: !0 };
}
const or = {
    nsg: ["subnet", "nic"],
    asg: ["nic", "vm", "vmss"],
    routeTable: ["subnet"],
    natGateway: ["subnet"],
    publicIp: [
      "vm",
      "lb",
      "appGateway",
      "natGateway",
      "bastion",
      "firewall",
      "vpnGateway",
      "nic",
    ],
    wafPolicy: ["appGateway", "frontDoor"],
    firewallPolicy: ["firewall"],
    ddos: ["vnet"],
    privateDnsZone: ["vnet"],
    availabilitySet: ["vm"],
    disk: ["vm"],
    recoveryVault: ["vm", "fileShare", "storageAccount", "sqlMi"],
    sentinel: ["logAnalytics"],
    alertRule: ["actionGroup"],
    budget: ["actionGroup"],
  },
  ir = new Set(["webApp", "functionApp", "logicApp", "appServicePlan"]),
  $t = new Set(["logAnalytics", "appInsights"]),
  Fe = new Set(["tenant", "mgmtGroup", "subscription", "resourceGroup"]);
function pn(e, t) {
  var v;
  const s = D(e),
    a = D(t),
    c = [];
  (["user", "group", "enterpriseApp", "managedIdentity"].includes(e) &&
    t === "group" &&
    c.push("member"),
    e === "managedIdentity" && a.identity && c.push("attach"),
    (v = or[e]) != null && v.includes(t) && c.push("associate"),
    e === "privateEndpoint" && a.privateLink && c.push("privateLink"),
    e === "vnet" && t === "vnet" && c.push("peering"),
    ir.has(e) && t === "subnet" && c.push("integration"),
    $t.has(t) &&
      Le(e) &&
      !$t.has(e) &&
      !s.noTraffic &&
      !Fe.has(e) &&
      c.push("monitor"),
    t === "alertRule" && Le(e) && !s.noTraffic && c.push("associate"));
  const l =
      ((s.principal || s.identity) && Le(t) && t !== "managedIdentity") ||
      (s.principal && t === "managedIdentity"),
    m =
      !s.noTraffic &&
      !a.noTraffic &&
      !Ue(e) &&
      !Ue(t) &&
      !Fe.has(e) &&
      !Fe.has(t) &&
      !(e === "vnet" && t === "vnet") &&
      e !== "privateEndpoint" &&
      !$t.has(t);
  return (
    s.principal && l && c.push("rbac"),
    m && c.push("traffic"),
    !s.principal && l && c.push("rbac"),
    [...new Set(c)]
  );
}
function Pn(e, t, s) {
  if (e.id === t.id) return { msg: "Drag the handle to a different box." };
  let a = e,
    c = t,
    l = pn(e.type, t.type);
  if (!l.length) {
    const v = pn(t.type, e.type).filter((x) => x !== "traffic" && x !== "rbac");
    v.length && ((l = v), (a = t), (c = e));
  }
  if (!l.length) {
    const v = D(e.type),
      x = D(t.type);
    let A = v.connectHint || x.connectHint;
    return (
      !A &&
        Fe.has(e.type) &&
        (A = `${v.name}s are scopes, not endpoints. To give someone access, drag from a user, group or managed identity to the ${Je(v.name)}.`),
      !A &&
        Ue(e.type) &&
        (A = `${v.name}s get access through role assignments on Azure resources, or by joining a group. ${Ue(t.type) ? "Connect a user to a group, or the group to an Azure resource." : ""}`),
      !A &&
        x.external &&
        (A = `${x.name} is outside Azure. Draw traffic from it to your entry point instead.`),
      { msg: A || `${v.name} and ${Je(x.name)} don't connect directly.` }
    );
  }
  const m = l.filter(
    (v) => !s.some((x) => x.from === a.id && x.to === c.id && x.kind === v),
  );
  return m.length
    ? { kinds: m, from: a, to: c }
    : { msg: "These two are already connected." };
}
function Ce(e, t, s) {
  const a = { id: Re(), from: e.id, to: t.id, kind: s };
  return (
    s === "rbac" && (a.role = Ge[t.type] || Sn(t.type)[0]),
    s === "traffic" && (a.label = cr(e.type, t.type)),
    a
  );
}
function cr(e, t) {
  return ["sqlDb", "sqlServer", "sqlMi"].includes(t)
    ? "TCP 1433"
    : t === "postgres"
      ? "TCP 5432"
      : t === "mysql"
        ? "TCP 3306"
        : t === "redis"
          ? "TLS 6380"
          : ["serviceBus", "eventHubs"].includes(t)
            ? "AMQP 5671"
            : e === "onprem" || t === "onprem"
              ? "Site-to-site VPN"
              : ["vm", "vmss"].includes(t) && e === "bastion"
                ? "RDP/SSH"
                : "HTTPS 443";
}
const lr = [
  "Alex Kim",
  "Priya Shah",
  "Sam Lee",
  "Maya Patel",
  "Leo Garcia",
  "Nina Rossi",
  "Omar Haddad",
  "Ana Silva",
];
function In(e, t) {
  const s = new Set(t.map((v) => v.name.toLowerCase()));
  if (e === "user") {
    const v = lr.find((x) => !s.has(x.toLowerCase()));
    if (v) return v;
  }
  let a = D(e).defName || D(e).name;
  if (!s.has(a.toLowerCase())) return a;
  const c = a.match(/^(.*?)(\d+)$/),
    l = c
      ? c[1]
      : a + (/[a-z0-9]$/.test(a) && D(e).naming === "storage" ? "" : "-"),
    m = c ? c[2].length : 2;
  for (let v = c ? +c[2] + 1 : 2; v < 999; v++) {
    const x = l + String(v).padStart(m, "0");
    if (!s.has(x.toLowerCase())) return x;
  }
  return a + "-" + Re().slice(1, 4);
}
function Gn(e) {
  const t = D(e.type),
    s = e.name || "";
  return s.trim()
    ? Ue(e.type) ||
      t.external ||
      e.type === "tenant" ||
      e.type === "defender" ||
      e.type === "sentinel"
      ? null
      : t.naming === "storage" && !/^[a-z0-9]{3,24}$/.test(s)
        ? "Storage account names: 3–24 lowercase letters and numbers only, unique across all of Azure."
        : t.naming === "keyvault" &&
            !/^[a-zA-Z](?!.*--)[a-zA-Z0-9-]{1,22}[a-zA-Z0-9]$/.test(s)
          ? "Key Vault names: 3–24 letters, numbers and hyphens, start with a letter, unique across Azure."
          : t.naming === "alnum5_50" && !/^[a-zA-Z0-9]{5,50}$/.test(s)
            ? "Registry names: 5–50 letters and numbers only (no hyphens), unique across Azure."
            : /\s/.test(s)
              ? "Azure resource names cannot contain spaces. Use hyphens, e.g. vm-web-01."
              : s.length > 80
                ? "Too long: most Azure names allow up to 64–80 characters."
                : null
    : "Give it a name.";
}
function Xe(e) {
  const t = String(e || "")
    .trim()
    .match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})\/(\d{1,2})$/);
  if (!t) return null;
  const s = t.slice(1, 5).map(Number),
    a = +t[5];
  if (s.some((v) => v > 255) || a > 32) return null;
  const c = ((s[0] << 24) >>> 0) + (s[1] << 16) + (s[2] << 8) + s[3],
    l = 2 ** (32 - a),
    m = Math.floor(c / l) * l;
  return { start: m, end: m + l - 1, bits: a, size: l, aligned: m === c };
}
const dr = (e, t) => e.start >= t.start && e.end <= t.end,
  un = (e, t) => e.start <= t.end && t.start <= e.end,
  St = { AzureBastionSubnet: 26, AzureFirewallSubnet: 26, GatewaySubnet: 27 },
  gn = new Set([
    "vm",
    "vmss",
    "webApp",
    "functionApp",
    "aks",
    "containerApp",
    "aci",
    "logicApp",
    "apim",
    "dataFactory",
    "streamAnalytics",
    "synapse",
    "mlWorkspace",
  ]),
  pr = new Set([
    "webApp",
    "functionApp",
    "aks",
    "containerApp",
    "vm",
    "vmss",
    "appGateway",
    "firewall",
    "frontDoor",
    "apim",
    "sqlDb",
    "sqlServer",
    "cosmos",
    "keyVault",
    "storageAccount",
    "serviceBus",
    "eventHubs",
    "openai",
    "aiFoundry",
    "aiSearch",
    "postgres",
    "mysql",
    "redis",
    "acr",
    "containerEnv",
    "logicApp",
    "dataFactory",
  ]);
function Ln(e) {
  const { nodes: t, edges: s } = e,
    { byId: a, kids: c } = se(t),
    l = [],
    m = (o, g, h, b, P, M) =>
      l.push({
        id: `${o}:${g || M}:${h}`,
        sev: o,
        node: g,
        edge: M,
        title: h,
        msg: b,
        fix: P,
      }),
    v = (o, g) => (h) => ({
      ...h,
      nodes: h.nodes.map((b) =>
        b.id === o ? { ...b, cfg: { ...b.cfg, ...g } } : b,
      ),
    }),
    x = (o, g, h = "any") =>
      s.filter(
        (b) =>
          b.kind === g &&
          ((h !== "in" && b.from === o) || (h !== "out" && b.to === o)),
      ),
    A = t.filter((o) => Le(o.type) && !Fe.has(o.type));
  for (const o of t) {
    const g = Gn(o);
    g && m("error", o.id, `Fix the name “${o.name}”`, g);
  }
  for (const [o, g] of c) {
    if (!o || !g) continue;
    const h = new Map();
    for (const b of g) {
      if (!Le(b.type)) continue;
      const P = b.type + "|" + b.name.toLowerCase();
      (h.has(P) &&
        m(
          "error",
          b.id,
          `Duplicate name “${b.name}”`,
          `Two ${D(b.type).name.toLowerCase()}s in the same place can't share a name.`,
        ),
        h.set(P, b.id));
    }
  }
  for (const o of t.filter((g) => g.type === "vnet")) {
    const g = Xe(o.cfg.space);
    g
      ? g.aligned ||
        m(
          "warn",
          o.id,
          `Address space of ${o.name}`,
          `${o.cfg.space} is not on a network boundary for /${g.bits}. Azure will reject it.`,
        )
      : m(
          "error",
          o.id,
          `Address space of ${o.name}`,
          `“${o.cfg.space}” is not a valid IPv4 range. Use CIDR notation, e.g. 10.0.0.0/16.`,
        );
    const h = (c.get(o.id) || []).filter((b) => b.type === "subnet");
    h.forEach((b, P) => {
      const M = Xe(b.cfg.prefix);
      if (!M)
        return m(
          "error",
          b.id,
          `Address range of ${b.name}`,
          `“${b.cfg.prefix}” is not a valid range. Example: 10.0.1.0/24.`,
        );
      (M.aligned ||
        m(
          "error",
          b.id,
          `Address range of ${b.name}`,
          `${b.cfg.prefix} is not on a /${M.bits} boundary.`,
        ),
        g &&
          !dr(M, g) &&
          m(
            "error",
            b.id,
            `${b.name} is outside its VNet`,
            `${b.cfg.prefix} is not inside ${o.name}'s address space ${o.cfg.space}.`,
          ));
      for (const L of h.slice(P + 1)) {
        const T = Xe(L.cfg.prefix);
        T &&
          un(M, T) &&
          m(
            "error",
            b.id,
            "Subnets overlap",
            `${b.name} (${b.cfg.prefix}) overlaps ${L.name} (${L.cfg.prefix}). Each subnet needs its own range.`,
          );
      }
      (St[b.name] &&
        M.bits > St[b.name] &&
        m(
          "error",
          b.id,
          `${b.name} is too small`,
          `${b.name} must be /${St[b.name]} or larger (you have /${M.bits}).`,
        ),
        M.bits > 29 &&
          m(
            "error",
            b.id,
            `${b.name} is too small`,
            "The smallest subnet Azure allows is /29.",
          ));
    });
  }
  for (const o of s.filter((g) => g.kind === "peering")) {
    const g = a.get(o.from),
      h = a.get(o.to),
      b = Xe(g == null ? void 0 : g.cfg.space),
      P = Xe(h == null ? void 0 : h.cfg.space);
    b &&
      P &&
      un(b, P) &&
      m(
        "error",
        g.id,
        "Peered VNets overlap",
        `${g.name} (${g.cfg.space}) and ${h.name} (${h.cfg.space}) overlap, so they can't be peered. Give them different ranges.`,
      );
  }
  for (const o of t.filter((g) => g.type === "subnet" && !Et[g.name])) {
    const g = (c.get(o.id) || []).filter((b) =>
      ["vm", "vmss", "nic", "aks", "aci"].includes(b.type),
    );
    g.length &&
      !x(o.id, "associate", "in").some((b) => {
        var P;
        return ((P = a.get(b.from)) == null ? void 0 : P.type) === "nsg";
      }) &&
      m(
        "warn",
        o.id,
        `No NSG on ${o.name}`,
        `${o.name} hosts ${g.map((b) => b.name).join(", ")} but has no network security group, so nothing filters its traffic.`,
        (b) => {
          const P = we(o.id, "resourceGroup", se(b.nodes).byId);
          if (!P) return b;
          const M = mt("nsg", P.id, b.nodes, {
            name: "nsg-" + o.name.replace(/^snet-/, ""),
          });
          return {
            ...b,
            nodes: [...b.nodes, M],
            edges: [...b.edges, Ce(M, o, "associate")],
          };
        },
      );
    const h = (c.get(o.id) || [])[0];
    h &&
      D(h.type).subnetName &&
      o.name !== D(h.type).subnetName &&
      m(
        "error",
        o.id,
        `Wrong subnet name for ${D(h.type).name}`,
        `${D(h.type).name} only works in a subnet named ${D(h.type).subnetName}.`,
        (b) => ({
          ...b,
          nodes: b.nodes.map((P) =>
            P.id === o.id ? { ...P, name: D(h.type).subnetName } : P,
          ),
        }),
      );
  }
  const k = t.filter((o) => o.type === "vm");
  for (const o of k)
    o.cfg.publicIp &&
      m(
        "warn",
        o.id,
        `${o.name} has a public IP`,
        "A VM with a public IP is exposed to internet scans. Remove it and manage the VM through Azure Bastion.",
        v(o.id, { publicIp: !1 }),
      );
  k.length &&
    !t.some((o) => o.type === "bastion") &&
    m(
      "tip",
      k[0].id,
      "Add Azure Bastion",
      "To sign in to VMs without public IPs, add an AzureBastionSubnet (/26) to the VNet and put Azure Bastion in it.",
    );
  for (const o of t.filter(
    (g) =>
      (g.type === "webApp" || g.type === "functionApp") &&
      g.cfg.httpsOnly === !1,
  ))
    m(
      "warn",
      o.id,
      `${o.name} allows plain HTTP`,
      "Turn on HTTPS only so traffic is always encrypted.",
      v(o.id, { httpsOnly: !0 }),
    );
  for (const o of t) {
    const g = D(o.type);
    if (!g.privateLink || !g.fields.some((b) => b.k === "publicAccess"))
      continue;
    const h = x(o.id, "privateLink", "in");
    (o.cfg.publicAccess &&
      !h.length &&
      !gn.has(o.type) &&
      m(
        "warn",
        o.id,
        `${o.name} is open to the internet`,
        "Public network access is on. Turn it off and add a private endpoint in a subnet so only your network can reach it.",
        v(o.id, { publicAccess: !1 }),
      ),
      !o.cfg.publicAccess &&
        !h.length &&
        m(
          "warn",
          o.id,
          `Nothing can reach ${o.name}`,
          "Public access is off but there is no private endpoint. Add a Private endpoint in a subnet and connect it to this resource.",
        ));
  }
  for (const o of t.filter((g) => g.type === "privateEndpoint")) {
    const g = x(o.id, "privateLink", "out").map((M) => a.get(M.to))[0];
    if (!g) {
      m(
        "error",
        o.id,
        `${o.name} points at nothing`,
        "Connect the private endpoint to the service it should expose (drag its handle to the service).",
      );
      continue;
    }
    const h = zn[D(g.type).privateLink],
      b = we(o.id, "vnet", a);
    if (!h || !b || h.includes("<")) continue;
    const P = t.find((M) => M.type === "privateDnsZone" && M.name === h);
    (!P ||
      !s.some(
        (M) => M.kind === "associate" && M.from === P.id && M.to === b.id,
      )) &&
      m(
        "warn",
        o.id,
        `Private DNS for ${g.name}`,
        `Without the private DNS zone ${h} linked to ${b.name}, ${g.name}'s name still resolves to its public IP.`,
        (M) => {
          const L = se(M.nodes);
          let T = M.nodes.find(
              (_) => _.type === "privateDnsZone" && _.name === h,
            ),
            V = M.nodes;
          if (!T) {
            const _ = we(o.id, "resourceGroup", L.byId);
            ((T = mt("privateDnsZone", _.id, M.nodes, { name: h })),
              (V = [...M.nodes, T]));
          }
          return { ...M, nodes: V, edges: [...M.edges, Ce(T, b, "associate")] };
        },
      );
  }
  for (const o of t.filter((g) => g.type === "keyVault"))
    (o.cfg.purge ||
      m(
        "warn",
        o.id,
        `Purge protection off on ${o.name}`,
        "Turn on purge protection so a deleted vault or secret cannot be destroyed before the retention period ends.",
        v(o.id, { purge: !0 }),
      ),
      o.cfg.rbac ||
        m(
          "tip",
          o.id,
          `Use Azure RBAC on ${o.name}`,
          "The RBAC permission model (roles like Key Vault Secrets User) is the recommended way to control access.",
          v(o.id, { rbac: !0 }),
        ));
  for (const o of t.filter((g) => g.type === "storageAccount"))
    (o.cfg.blobPublic &&
      m(
        "warn",
        o.id,
        `Anonymous blob access on ${o.name}`,
        "Anyone with a URL could read blobs in public containers. Turn it off unless you really serve public files.",
        v(o.id, { blobPublic: !1 }),
      ),
      o.cfg.sharedKey &&
        m(
          "tip",
          o.id,
          `Account keys allowed on ${o.name}`,
          "Turn off storage account key access so only Entra identities with roles can get in.",
          v(o.id, { sharedKey: !1 }),
        ));
  for (const o of t.filter((g) => g.type === "sqlServer" && !g.cfg.entraOnly))
    m(
      "warn",
      o.id,
      `SQL passwords on ${o.name}`,
      "Use Microsoft Entra-only authentication: apps connect with managed identities, people with their Entra accounts.",
      v(o.id, { entraOnly: !0 }),
    );
  for (const o of t.filter((g) => g.type === "cosmos" && g.cfg.localAuth))
    m(
      "tip",
      o.id,
      `Keys enabled on ${o.name}`,
      "Turn off key-based auth and give apps the Cosmos DB Built-in Data Contributor role instead.",
      v(o.id, { localAuth: !1 }),
    );
  for (const o of t.filter(
    (g) =>
      g.type === "appGateway" &&
      !x(g.id, "associate", "in").some((h) => {
        var b;
        return ((b = a.get(h.from)) == null ? void 0 : b.type) === "publicIp";
      }),
  ))
    m(
      "tip",
      o.id,
      `${o.name} has no public IP`,
      "An internet-facing Application Gateway needs a Standard public IP. Add one and connect it to the gateway.",
    );
  for (const o of s.filter((g) => g.kind === "rbac")) {
    const g = a.get(o.from),
      h = a.get(o.to);
    !g ||
      !h ||
      (o.role ||
        m(
          "error",
          null,
          "Role assignment without a role",
          `Pick a role for ${g.name} → ${h.name}.`,
          null,
          o.id,
        ),
      g.type === "user" &&
        ["Owner", "Contributor", "User Access Administrator"].includes(
          o.role,
        ) &&
        m(
          "warn",
          null,
          `${g.name} is ${o.role} directly`,
          `Give roles to groups, not to individual people, and use Privileged Identity Management for powerful roles like ${o.role}.`,
          null,
          o.id,
        ),
      D(g.type).identity &&
        !g.cfg.identity &&
        !s.some((b) => b.kind === "attach" && b.to === g.id) &&
        m(
          "error",
          g.id,
          `${g.name} has no identity`,
          `${g.name} has a role on ${h.name} but no managed identity to use it. Turn on its system-assigned identity.`,
          v(g.id, { identity: !0 }),
        ),
      (g.type === "managedIdentity" || D(g.type).identity) &&
        ["Owner", "Contributor"].includes(o.role) &&
        Ge[h.type] &&
        m(
          "tip",
          null,
          `Least privilege for ${g.name}`,
          `${o.role} manages ${h.name} but does not let ${g.name} read its data. Use ${Ge[h.type]} instead.`,
          (b) => ({
            ...b,
            edges: b.edges.map((P) =>
              P.id === o.id ? { ...P, role: Ge[h.type] } : P,
            ),
          }),
          o.id,
        ));
  }
  for (const o of s.filter((g) => g.kind === "traffic")) {
    const g = a.get(o.from),
      h = a.get(o.to);
    if (!g || !h || !gn.has(g.type) || !Ge[h.type]) continue;
    const b = [
        g.id,
        ...s
          .filter((M) => M.kind === "attach" && M.to === g.id)
          .map((M) => M.from),
      ],
      P = [h.id, ...nt(h.id, a).map((M) => M.id)];
    s.some(
      (M) => M.kind === "rbac" && b.includes(M.from) && P.includes(M.to),
    ) ||
      m(
        "tip",
        g.id,
        `Passwordless access from ${g.name} to ${h.name}`,
        `Give ${g.name}'s managed identity the ${Ge[h.type]} role on ${h.name}, so it connects with no keys or connection-string secrets.`,
        (M) => {
          const L = M.nodes.find((V) => V.id === g.id),
            T = { ...Ce(L, h, "rbac"), role: Ge[h.type] };
          return {
            ...M,
            nodes: M.nodes.map((V) =>
              V.id === g.id && D(V.type).identity
                ? { ...V, cfg: { ...V.cfg, identity: !0 } }
                : V,
            ),
            edges: [...M.edges, T],
          };
        },
      );
  }
  const u = t.filter((o) => o.type === "aks"),
    i = t.find((o) => o.type === "acr");
  if (i)
    for (const o of u)
      s.some(
        (g) =>
          g.kind === "rbac" &&
          g.from === o.id &&
          g.to === i.id &&
          g.role === "AcrPull",
      ) ||
        m(
          "tip",
          o.id,
          `${o.name} can't pull images yet`,
          `Give ${o.name} the AcrPull role on ${i.name} (az aks update --attach-acr does this for you).`,
          (g) => ({
            ...g,
            nodes: g.nodes.map((h) =>
              h.id === o.id ? { ...h, cfg: { ...h.cfg, identity: !0 } } : h,
            ),
            edges: [...g.edges, { ...Ce(o, i, "rbac"), role: "AcrPull" }],
          }),
        );
  const d = t.find((o) => o.type === "logAnalytics"),
    w = A.filter((o) => pr.has(o.type));
  if (
    (w.length >= 2 &&
      !d &&
      m(
        "tip",
        null,
        "Add monitoring",
        "Add a Log Analytics workspace and send your resources’ logs and metrics to it, so you can troubleshoot and alert.",
      ),
    d)
  ) {
    const o = w.filter(
      (g) => !s.some((h) => h.kind === "monitor" && h.from === g.id),
    );
    o.length &&
      m(
        "tip",
        d.id,
        `${o.length} resource${o.length > 1 ? "s" : ""} not sending logs`,
        `${o
          .map((g) => g.name)
          .slice(0, 5)
          .join(
            ", ",
          )}${o.length > 5 ? "…" : ""} ha${o.length > 1 ? "ve" : "s"} no diagnostic setting to ${d.name}.`,
        (g) => ({
          ...g,
          edges: [...g.edges, ...o.map((h) => Ce(h, d, "monitor"))],
        }),
      );
  }
  for (const o of t.filter((g) => g.type === "subscription")) {
    const g = rt(o.id, c).map((h) => a.get(h));
    g.some(
      (h) =>
        h.type !== "subscription" && h.type !== "resourceGroup" && Le(h.type),
    ) &&
      !g.some((h) => h.type === "budget") &&
      m(
        "tip",
        o.id,
        `No budget on ${o.name}`,
        "Add a budget so you get an email before spending surprises you.",
        (h) => ({ ...h, nodes: [...h.nodes, mt("budget", o.id, h.nodes)] }),
      );
  }
  for (const o of t.filter((g) => g.type === "functionApp"))
    t.some((g) => g.type === "storageAccount") ||
      m(
        "tip",
        o.id,
        `${o.name} needs storage`,
        "Every function app needs a storage account (for triggers, state and deployment packages). Add one.",
      );
  return l.sort((o, g) => mn[o.sev] - mn[g.sev]);
}
const mn = { error: 0, warn: 1, tip: 2 };
function mt(e, t, s, a = {}) {
  const c = {
      id: Re(),
      type: e,
      name: a.name || In(e, s),
      parent: t || null,
      x: 0,
      y: 0,
      cfg: { ...Cn(e), ...(a.cfg || {}) },
    },
    l = ur(c, s);
  return { ...c, ...l, ...(a.x != null ? { x: a.x, y: a.y } : {}) };
}
function ur(e, t) {
  var k, u;
  const s = t.filter(
    (i) => (i.parent || null) === (e.parent || null) && i.id !== e.id,
  );
  if (!s.length) return { x: 0, y: 0 };
  const a = Lt(t),
    c = s.map((i) => {
      const d = a.get(i.id);
      return {
        x: i.x,
        y: i.y,
        w: (d == null ? void 0 : d.w) || de,
        h: (d == null ? void 0 : d.h) || fe,
      };
    }),
    l = Y(e.type) ? ((k = D(e.type).min) == null ? void 0 : k[0]) || 260 : de,
    m = Y(e.type) ? ((u = D(e.type).min) == null ? void 0 : u[1]) || 120 : fe,
    v = Math.max(...c.map((i) => i.x + i.w)),
    x = Math.max(...c.map((i) => i.y + i.h)),
    A = (i, d) =>
      c.some(
        (w) =>
          i < w.x + w.w + O &&
          i + l + O > w.x &&
          d < w.y + w.h + O &&
          d + m + O > w.y,
      );
  for (let i = 0; i <= x; i += fe + O)
    for (let d = 0; d + l <= Math.max(v, l); d += de + O)
      if (!A(d, i)) return { x: d, y: i };
  return { x: 0, y: x + O };
}
const hn = Object.fromEntries(Vt.map((e, t) => [e.id, t]));
function Tn(e, t = {}) {
  const s = t === !0 || t.byType,
    a = new Map(e.map((x) => [x.id, { x: x.x, y: x.y }])),
    { kids: c } = se(e),
    l = new Map(),
    m = (x) => {
      if (!Y(x.type)) return { w: de, h: fe };
      const A = v(x.id),
        [k, u] = D(x.type).min || [240, 120];
      return {
        w: Math.max(k, be + A.w + be, Ot(x)),
        h: Math.max(u, qe + A.h + be),
      };
    };
  function v(x) {
    const A = [...(c.get(x) || [])],
      k = x ? e.find((M) => M.id === x) : null,
      u = (k == null ? void 0 : k.type) === "tenant";
    A.sort((M, L) => {
      const T = Y(M.type) ? 1 : 0,
        V = Y(L.type) ? 1 : 0;
      if (u && T !== V) return T - V;
      if (!u && T !== V) return V - T;
      const _ = hn[D(M.type).cat] - hn[D(L.type).cat];
      if (s) return _;
      if (!x) return M.x - L.x || M.y - L.y || _;
      const ye = (K) => Math.round(K.y / (fe / 2 + O));
      return ye(M) - ye(L) || M.x - L.x || _;
    });
    for (const M of A) l.set(M.id, m(M));
    if (!x) {
      let M = 0,
        L = 0;
      for (const V of A.filter((_) => D(_.type).external))
        (a.set(V.id, { x: 0, y: M }), (M += fe + O * 2), (L = de + 90));
      let T = L;
      for (const V of A.filter((_) => !D(_.type).external))
        (a.set(V.id, { x: T, y: 0 }), (T += l.get(V.id).w + 80));
      return { w: T, h: M };
    }
    const i = A.filter((M) => Y(M.type)),
      d = A.filter((M) => !Y(M.type)),
      w = (M, L, T) => {
        if (!M.length) return { w: 0, h: 0 };
        const V = M.reduce(
            (me, le) => me + (l.get(le.id).w + O) * (l.get(le.id).h + O),
            0,
          ),
          _ = Math.max(...M.map((me) => l.get(me.id).w)),
          ye = Math.max(_, Math.min(1600, Math.sqrt(V) * 1.5));
        let K = 0,
          xe = 0,
          Me = 0,
          re = 0;
        for (const me of M) {
          const le = l.get(me.id);
          (K > 0 && K + le.w > ye && ((K = 0), (xe += Me + O), (Me = 0)),
            a.set(me.id, { x: L + K, y: T + xe }),
            (K += le.w + O),
            (re = Math.max(re, K - O)),
            (Me = Math.max(Me, le.h)));
        }
        return { w: re, h: xe + Me };
      },
      o = (M, L, T, V) => {
        M.forEach((ye, K) =>
          a.set(ye.id, {
            x: L + (K % V) * (de + O),
            y: T + Math.floor(K / V) * (fe + O),
          }),
        );
        const _ = Math.ceil(M.length / V);
        return M.length
          ? { w: Math.min(V, M.length) * (de + O) - O, h: _ * (fe + O) - O }
          : { w: 0, h: 0 };
      };
    if (u) {
      const M = w(i, 0, 0),
        L = Math.max(
          1,
          Math.min(d.length, Math.floor((Math.max(M.w, de) + O) / (de + O))),
        ),
        T = o(d, 0, 0, L);
      if (d.length)
        for (const V of i)
          a.set(V.id, { x: a.get(V.id).x, y: a.get(V.id).y + T.h + O * 1.5 });
      return {
        w: Math.max(M.w, T.w),
        h: T.h + (d.length && i.length ? O * 1.5 : 0) + M.h,
      };
    }
    const g = w(i, 0, 0);
    if (!d.length) return g;
    let h;
    if (g.h) {
      const M = Math.max(1, Math.floor((g.h + O) / (fe + O)));
      h = Math.min(3, Math.max(1, Math.ceil(d.length / M)));
    } else h = Math.min(4, Math.max(1, Math.round(Math.sqrt(d.length * 1.5))));
    const b = g.w ? g.w + O * 1.5 : 0,
      P = o(d, b, 0, h);
    return { w: b + P.w, h: Math.max(g.h, P.h) };
  }
  return (v(null), e.map((x) => ({ ...x, ...a.get(x.id) })));
}
function fn(e, t = null) {
  const { kids: s } = se(e),
    a = new Map(
      e.map((v) => [
        v.id,
        { x: Math.max(0, Math.round(v.x)), y: Math.max(0, Math.round(v.y)) },
      ]),
    ),
    c = new Map(),
    l = (v) => {
      if (!Y(v.type)) return { w: de, h: fe };
      m(v.id);
      let x = 0,
        A = 0;
      for (const i of s.get(v.id) || []) {
        const d = a.get(i.id),
          w = c.get(i.id);
        ((x = Math.max(x, d.x + w.w)), (A = Math.max(A, d.y + w.h)));
      }
      const [k, u] = D(v.type).min || [240, 120];
      return {
        w: Math.max(k, Ot(v), be + x + be),
        h: Math.max(u, qe + A + be),
      };
    };
  function m(v) {
    const x = s.get(v) || [];
    for (const i of x) c.set(i.id, l(i));
    const A = [...x].sort((i, d) =>
        i.id === t
          ? -1
          : d.id === t
            ? 1
            : a.get(i.id).y - a.get(d.id).y || a.get(i.id).x - a.get(d.id).x,
      ),
      k = [],
      u = (i, d, w) =>
        k.some(
          (o) =>
            i < o.x + o.w + O &&
            i + w.w + O > o.x &&
            d < o.y + o.h + O &&
            d + w.h + O > o.y,
        );
    for (const i of A) {
      const d = c.get(i.id),
        w = a.get(i.id);
      let o = w;
      if (u(w.x, w.y, d)) {
        const g = [];
        for (const h of k)
          g.push(
            { x: h.x + h.w + O, y: w.y },
            { x: w.x, y: h.y + h.h + O },
            { x: h.x + h.w + O, y: h.y },
            { x: h.x, y: h.y + h.h + O },
          );
        o = g
          .filter((h) => !u(h.x, h.y, d))
          .sort(
            (h, b) =>
              Math.hypot(h.x - w.x, h.y - w.y) -
              Math.hypot(b.x - w.x, b.y - w.y),
          )[0] || { x: w.x, y: Math.max(...k.map((h) => h.y + h.h)) + O };
      }
      (a.set(i.id, o), k.push({ ...o, ...d }));
    }
  }
  return (
    m(null),
    e.map((v) => {
      const x = a.get(v.id);
      return x.x === v.x && x.y === v.y ? v : { ...v, x: x.x, y: x.y };
    })
  );
}
function gr(e, t) {
  const { kids: s } = se(e.nodes),
    a = new Set(t.flatMap((c) => rt(c, s)));
  return {
    ...e,
    nodes: e.nodes.filter((c) => !a.has(c.id)),
    edges: e.edges.filter((c) => !a.has(c.from) && !a.has(c.to)),
  };
}
function mr(e, t) {
  const { byId: s, kids: a } = se(e.nodes),
    c = rt(t, a),
    l = new Map(c.map((A) => [A, Re()]));
  let m = e.nodes;
  const v = [];
  for (const A of c) {
    const k = s.get(A),
      u =
        A !== t
          ? k.name
          : k.type === "subnet"
            ? k.name + "-copy"
            : In(k.type, [...m, ...v]);
    v.push({
      ...k,
      id: l.get(A),
      parent: A === t ? k.parent : l.get(k.parent),
      name: u,
      x: A === t ? k.x + 24 : k.x,
      y: A === t ? k.y + 24 : k.y,
      cfg: { ...k.cfg },
    });
  }
  m = [...m, ...v];
  const x = [
    ...e.edges,
    ...e.edges
      .filter((A) => l.has(A.from) && l.has(A.to))
      .map((A) => ({ ...A, id: Re(), from: l.get(A.from), to: l.get(A.to) })),
  ];
  return { design: { ...e, nodes: m, edges: x }, id: l.get(t) };
}
function hr(e) {
  const t = (a) => e.nodes.some((c) => c.type === a),
    s = e.nodes.filter((a) => Le(a.type) && !Fe.has(a.type));
  return t("tenant")
    ? t("subscription")
      ? t("resourceGroup")
        ? s.length < 2
          ? {
              step: 4,
              text: "Add resources into the resource group: for example a Virtual network with a Subnet, an App Service plan with a Web app, or a Storage account.",
              type: null,
            }
          : e.edges.length
            ? !t("user") && !t("group")
              ? {
                  step: 6,
                  text: "Who manages this? Drop a Group into the tenant and connect it to the resource group to give it a role.",
                  type: "group",
                }
              : {
                  step: 7,
                  text: "Looking good! Open Checks to harden the design, then Build guide to turn it into step-by-step portal instructions.",
                  type: null,
                }
            : {
                step: 5,
                text: "Connect things: hover a box, then drag its round handle onto another box. Connections can be traffic, role assignments, private endpoints and more.",
                type: null,
              }
        : {
            step: 3,
            text: "Drag a Resource group into the subscription. It holds resources that live and die together.",
            type: "resourceGroup",
          }
      : {
          step: 2,
          text: "Drag a Subscription into your tenant. A subscription is where resources are billed and access is managed.",
          type: "subscription",
        }
    : {
        step: 1,
        text: "Drag a Tenant from the right onto the board. Everything in Azure belongs to a Microsoft Entra tenant.",
        type: "tenant",
      };
}
const fr = 7,
  zt = (e, t) =>
    e.x >= t.x &&
    e.y >= t.y &&
    e.x + e.w <= t.x + t.w &&
    e.y + e.h <= t.y + t.h;
function Rt(e, t) {
  if (zt(e, t) || zt(t, e)) {
    const [u, i, d] = zt(e, t) ? [e, t, !1] : [t, e, !0],
      w = { x: u.x + u.w / 2, y: u.y },
      o = { x: i.x + i.w - 26, y: i.y + 40 },
      g = { x: w.x, y: w.y - 60 },
      h = { x: o.x, y: o.y + 60 },
      [b, P, M, L] = d ? [o, w, h, g] : [w, o, g, h];
    return {
      d: `M${b.x},${b.y} C${M.x},${M.y} ${L.x},${L.y} ${P.x},${P.y}`,
      mid: bn(b, M, L, P),
    };
  }
  const s = { x: e.x + e.w / 2, y: e.y + e.h / 2 },
    a = { x: t.x + t.w / 2, y: t.y + t.h / 2 },
    c = a.x - s.x,
    l = a.y - s.y,
    m = Math.abs(c) / (e.w + t.w) > Math.abs(l) / (e.h + t.h);
  let v, x, A, k;
  if (m) {
    ((v = { x: c > 0 ? e.x + e.w : e.x, y: s.y }),
      (x = { x: c > 0 ? t.x : t.x + t.w, y: a.y }));
    const u = Math.max(36, Math.abs(x.x - v.x) / 2);
    ((A = { x: v.x + (c > 0 ? u : -u), y: v.y }),
      (k = { x: x.x - (c > 0 ? u : -u), y: x.y }));
  } else {
    ((v = { x: s.x, y: l > 0 ? e.y + e.h : e.y }),
      (x = { x: a.x, y: l > 0 ? t.y : t.y + t.h }));
    const u = Math.max(36, Math.abs(x.y - v.y) / 2);
    ((A = { x: v.x, y: v.y + (l > 0 ? u : -u) }),
      (k = { x: x.x, y: x.y - (l > 0 ? u : -u) }));
  }
  return {
    d: `M${v.x},${v.y} C${A.x},${A.y} ${k.x},${k.y} ${x.x},${x.y}`,
    mid: bn(v, A, k, x),
  };
}
const bn = (e, t, s, a) => ({
  x: (e.x + 3 * t.x + 3 * s.x + a.x) / 8,
  y: (e.y + 3 * t.y + 3 * s.y + a.y) / 8,
});
function En(e) {
  var t;
  return e.kind === "rbac"
    ? e.role || "Role?"
    : e.kind === "traffic"
      ? e.label || ""
      : ((t = ne[e.kind]) == null ? void 0 : t.short) || "";
}
const yn = {
    tenant: { fill: "#f3f8ff", stroke: "#0a6fd6", width: 2 },
    mgmtGroup: { fill: "#f8f4fd", stroke: "#7c4dce", width: 1.6, dash: "7 5" },
    subscription: { fill: "#fffbf0", stroke: "#d99a00", width: 2 },
    resourceGroup: { fill: "#f7f9fc", stroke: "#5a7394", width: 1.5 },
    vnet: { fill: "#f0faf6", stroke: "#13926f", width: 1.8, dash: "8 5" },
    subnet: { fill: "#e8f6f1", stroke: "#2aa384", width: 1.4 },
    _: { fill: "#ffffff", stroke: "#8aa0bd", width: 1.4, dash: "5 4" },
  },
  br = [
    {
      id: "identity",
      title: "Identity in Microsoft Entra ID",
      note: "People, groups and app identities first, so you can grant access as you build.",
    },
    {
      id: "governance",
      title: "Governance: management groups, subscriptions, policy, cost",
      note: "Set the guardrails before anything is deployed.",
    },
    {
      id: "rg",
      title: "Resource groups",
      note: "One per workload and environment is a good start.",
    },
    {
      id: "foundation",
      title: "Shared foundation: identities and monitoring",
      note: "Managed identities and the Log Analytics workspace that everything else reports to.",
    },
    {
      id: "network",
      title: "Networking",
      note: "Virtual networks, subnets and the security that wraps them.",
    },
    {
      id: "data",
      title: "Security & data services",
      note: "Key Vault, storage, databases, messaging.",
    },
    { id: "ai", title: "AI & analytics", note: "" },
    { id: "compute", title: "Compute & apps", note: "Where your code runs." },
    {
      id: "edge",
      title: "Entry points & connectivity",
      note: "Gateways, load balancers, firewalls, Bastion, VPN.",
    },
    {
      id: "private",
      title: "Private endpoints & VNet integration",
      note: "Make the services private and let apps reach them through your network.",
    },
    {
      id: "access",
      title: "Access: role assignments & managed identities",
      note: "Least privilege: each identity gets only the roles it needs, on the smallest scope.",
    },
    { id: "monitor", title: "Monitoring & alerts", note: "" },
    {
      id: "traffic",
      title: "Wire up the application",
      note: "Point each caller at what it uses. Prefer managed identities over keys and connection strings with passwords.",
    },
    { id: "protect", title: "Protect what you built", note: "" },
  ],
  vn = {
    tenant: "identity",
    user: "identity",
    group: "identity",
    appReg: "identity",
    enterpriseApp: "identity",
    conditionalAccess: "identity",
    mgmtGroup: "governance",
    subscription: "governance",
    policy: "governance",
    budget: "governance",
    defender: "governance",
    resourceGroup: "rg",
    managedIdentity: "foundation",
    logAnalytics: "foundation",
    appInsights: "foundation",
    actionGroup: "foundation",
    vnet: "network",
    subnet: "network",
    nsg: "network",
    asg: "network",
    routeTable: "network",
    natGateway: "network",
    publicIp: "network",
    ddos: "network",
    dnsZone: "network",
    privateDnsZone: "network",
    localGateway: "network",
    nic: "network",
    networkWatcher: "network",
    keyVault: "data",
    storageAccount: "data",
    blobContainer: "data",
    fileShare: "data",
    queue: "data",
    table: "data",
    sqlServer: "data",
    sqlDb: "data",
    sqlMi: "data",
    cosmos: "data",
    postgres: "data",
    mysql: "data",
    redis: "data",
    recoveryVault: "data",
    appConfig: "data",
    serviceBus: "data",
    eventHubs: "data",
    eventGrid: "data",
    acr: "data",
    aiFoundry: "ai",
    openai: "ai",
    aiSearch: "ai",
    aiServices: "ai",
    docIntel: "ai",
    mlWorkspace: "ai",
    dataFactory: "ai",
    synapse: "ai",
    databricks: "ai",
    fabric: "ai",
    streamAnalytics: "ai",
    appServicePlan: "compute",
    webApp: "compute",
    functionApp: "compute",
    staticWebApp: "compute",
    logicApp: "compute",
    vm: "compute",
    vmss: "compute",
    availabilitySet: "compute",
    disk: "compute",
    aks: "compute",
    containerEnv: "compute",
    containerApp: "compute",
    aci: "compute",
    lb: "edge",
    appGateway: "edge",
    wafPolicy: "edge",
    frontDoor: "edge",
    trafficManager: "edge",
    firewallPolicy: "edge",
    firewall: "edge",
    bastion: "edge",
    vpnGateway: "edge",
    expressRoute: "edge",
    apim: "edge",
    privateEndpoint: "private",
    alertRule: "monitor",
    sentinel: "monitor",
    lock: "protect",
  },
  yr = [
    "tenant",
    "user",
    "group",
    "appReg",
    "enterpriseApp",
    "conditionalAccess",
    "mgmtGroup",
    "subscription",
    "defender",
    "policy",
    "budget",
    "resourceGroup",
    "logAnalytics",
    "appInsights",
    "actionGroup",
    "managedIdentity",
    "ddos",
    "vnet",
    "subnet",
    "nsg",
    "asg",
    "routeTable",
    "publicIp",
    "natGateway",
    "privateDnsZone",
    "dnsZone",
    "localGateway",
    "networkWatcher",
    "nic",
    "keyVault",
    "storageAccount",
    "blobContainer",
    "fileShare",
    "queue",
    "table",
    "acr",
    "sqlServer",
    "sqlDb",
    "sqlMi",
    "cosmos",
    "postgres",
    "mysql",
    "redis",
    "appConfig",
    "serviceBus",
    "eventHubs",
    "eventGrid",
    "recoveryVault",
  ],
  kn = (e) => yr.indexOf(e) + 1 || 999;
function ie(e, t) {
  var m;
  if (!e) return "<resource-id>";
  const s = we(e.id, "subscription", t),
    a = `/subscriptions/<${s ? s.name : "subscription"}-id>`;
  if (e.type === "subscription") return `/subscriptions/<${e.name}-id>`;
  if (e.type === "mgmtGroup")
    return `/providers/Microsoft.Management/managementGroups/${e.name}`;
  if (e.type === "resourceGroup") return `${a}/resourceGroups/${e.name}`;
  const c = ((m = Ee[e.type]) == null ? void 0 : m.arm) || "";
  if (!c.startsWith("Microsoft.")) {
    const v = t.get(e.parent),
      x = c.split("/"),
      A = x.length === 2 ? `${x[0]}/default/${x[1]}` : c;
    return `${ie(v, t)}/${A}/${e.name}`;
  }
  const l = we(e.id, "resourceGroup", t);
  return `${a}/resourceGroups/${l ? l.name : "<resource-group>"}/providers/${c}/${e.name}`;
}
const I = (e) =>
  /^[\w.\-/:@]+$/.test(String(e))
    ? String(e)
    : `"${String(e).replace(/"/g, '\\"')}"`;
function ht(e, t) {
  const s = e.parent ? t.get(e.parent) : null,
    a = we(e.id, "resourceGroup", t),
    c = we(e.id, "vnet", t),
    l = we(e.id, "subnet", t),
    m = we(e.id, "subscription", t);
  return {
    rg: (a == null ? void 0 : a.name) || "<resource-group>",
    region: ar(e, t),
    parent: s == null ? void 0 : s.name,
    parentType: s == null ? void 0 : s.type,
    vnet: c == null ? void 0 : c.name,
    subnet: l == null ? void 0 : l.name,
    sub: m == null ? void 0 : m.name,
    scope: s ? ie(s, t) : "<scope>",
  };
}
function vr(e, t) {
  var s;
  return e.type === "toggle"
    ? t
      ? "On"
      : "Off"
    : e.type === "select"
      ? ((s = e.options.find(([a]) => a === t)) == null ? void 0 : s[1]) ||
        (t === "" ? "Same as resource group" : t)
      : t === "" || t == null
        ? "—"
        : String(t);
}
function Ct(e, t) {
  const s = ht(e, t);
  switch (e.type) {
    case "managedIdentity":
      return `$(az identity show -g ${I(s.rg)} -n ${I(e.name)} --query principalId -o tsv)`;
    case "webApp":
      return `$(az webapp identity show -g ${I(s.rg)} -n ${I(e.name)} --query principalId -o tsv)`;
    case "functionApp":
      return `$(az functionapp identity show -g ${I(s.rg)} -n ${I(e.name)} --query principalId -o tsv)`;
    case "vm":
      return `$(az vm show -g ${I(s.rg)} -n ${I(e.name)} --query identity.principalId -o tsv)`;
    case "aks":
      return `$(az aks show -g ${I(s.rg)} -n ${I(e.name)} --query identityProfile.kubeletidentity.objectId -o tsv)`;
    case "containerApp":
      return `$(az containerapp show -g ${I(s.rg)} -n ${I(e.name)} --query identity.principalId -o tsv)`;
    case "group":
      return `$(az ad group show --group ${I(e.name)} --query id -o tsv)`;
    case "user":
      return `$(az ad user show --id ${I(e.cfg.upn)} --query id -o tsv)`;
    default:
      return `<object-id-of-${e.name.replace(/\s+/g, "-")}>`;
  }
}
const kr = (e) =>
  e === "user" ? "User" : e === "group" ? "Group" : "ServicePrincipal";
function bt(e) {
  const { nodes: t, edges: s } = e,
    { byId: a } = se(t),
    c = [],
    l = (u, i) => c.push({ phase: u, ...i }),
    m = (u) => {
      var i;
      return ((i = a.get(u)) == null ? void 0 : i.name) || "?";
    },
    v = (u) => {
      let i = 0;
      for (let d = u; d != null && d.parent; d = a.get(d.parent)) i++;
      return i;
    },
    x = t
      .filter((u) => vn[u.type] && !D(u.type).external)
      .sort((u, i) => kn(u.type) - kn(i.type) || v(u) - v(i));
  for (const u of x) {
    const i = Ee[u.type],
      d = ht(u, a),
      w = [];
    w.push(["Name", u.name]);
    const o = u.parent ? a.get(u.parent) : null;
    o && !["tenant"].includes(o.type) && w.push([Ee[o.type].name, o.name]);
    const g = we(u.id, "resourceGroup", a);
    (g &&
      (o == null ? void 0 : o.id) !== g.id &&
      w.push(["Resource group", g.name]),
      g &&
        (i.arm || "").startsWith("Microsoft.") &&
        !Ue(u.type) &&
        !i.fields.some((L) => L.k === "region") &&
        w.push(["Region", tt(d.region)]));
    for (const L of i.fields)
      L.k === "region"
        ? w.push(["Region", tt(u.cfg.region || d.region)])
        : w.push([L.label, vr(L, u.cfg[L.k])]);
    let b = i.cli ? i.cli(u, d) : null,
      P = `Create “${u.name}” (${i.name})`,
      M = "";
    if (
      (u.type === "tenant" &&
        (P = `Use (or create) the Microsoft Entra tenant “${u.name}”`),
      u.type === "subscription" &&
        (o == null ? void 0 : o.type) === "mgmtGroup" &&
        ((M = `Then move it into the management group ${o.name}.`),
        (b = `# create the subscription in the portal, then:
az account management-group subscription add --name ${I(o.name)} --subscription <${u.name}-id>`)),
      u.type === "mgmtGroup" &&
        (o == null ? void 0 : o.type) === "mgmtGroup" &&
        (b += ` --parent ${I(o.name)}`),
      u.type === "privateEndpoint")
    ) {
      const L = s.find((V) => V.kind === "privateLink" && V.from === u.id),
        T = L && a.get(L.to);
      if (T) {
        const V =
          u.cfg.subresource && u.cfg.subresource !== "auto"
            ? u.cfg.subresource
            : D(T.type).privateLink;
        ((P = `Create private endpoint “${u.name}” for ${T.name}`),
          w.push(
            ["Target resource", `${T.name} (${D(T.type).name})`],
            ["Target sub-resource", V],
            [
              "Private DNS zone",
              zn[V] || "Integrate with private DNS zone: Yes",
            ],
          ),
          (b = `az network private-endpoint create --resource-group ${I(d.rg)} --name ${I(u.name)} --vnet-name ${I(d.vnet)} --subnet ${I(d.subnet)} --private-connection-resource-id ${ie(T, a)} --group-id ${V} --connection-name ${I(u.name + "-conn")}`),
          (M = `Then turn off public network access on ${T.name}.`));
      } else
        M = "Not connected to a service yet: connect it on the board first.";
    }
    if (u.type === "webApp" || u.type === "functionApp") {
      const L = s.find((T) => T.kind === "integration" && T.from === u.id);
      L &&
        (M = `Its subnet ${m(L.to)} must be delegated to Microsoft.Web/serverFarms.`);
    }
    l(vn[u.type], {
      key: u.id,
      node: u.id,
      title: P,
      where: i.portal || `Azure portal → search “${i.name}” → + Create`,
      settings: w,
      cli: b,
      note: M,
      about: i.desc,
    });
  }
  for (const u of s) {
    const i = a.get(u.from),
      d = a.get(u.to);
    if (!i || !d) continue;
    const w = ht(i, a),
      o = ht(d, a),
      g = { key: "e:" + u.id, edge: u.id };
    switch (u.kind) {
      case "member":
        l("identity", {
          ...g,
          title: `Add ${i.name} to the group ${d.name}`,
          where: `Microsoft Entra ID → Groups → ${d.name} → Members → + Add members`,
          cli: `az ad group member add --group ${I(d.name)} --member-id ${Ct(i, a)}`,
        });
        break;
      case "rbac": {
        const h = /^Cosmos DB Built-in Data/.test(u.role || "");
        l("access", {
          ...g,
          title: `Give ${i.name} the “${u.role || "?"}” role on ${d.name}`,
          where: h
            ? "Cosmos DB data roles are assigned with the CLI (not in Access control)."
            : `Open ${d.name} → Access control (IAM) → + Add → Add role assignment → ${u.role} → Members: ${i.type === "managedIdentity" || D(i.type).identity ? "Managed identity" : "User, group, or service principal"} → ${i.name}`,
          settings: [
            ["Who", `${i.name} (${D(i.type).name})`],
            ["Role", u.role || "—"],
            ["Scope", `${d.name} (${D(d.type).name})`],
          ],
          cli: h
            ? `az cosmosdb sql role assignment create --resource-group ${I(o.rg)} --account-name ${I(d.name)} --role-definition-name ${I(u.role)} --principal-id ${Ct(i, a)} --scope "/"`
            : `az role assignment create --assignee-object-id ${Ct(i, a)} --assignee-principal-type ${kr(i.type)} --role ${I(u.role)} --scope ${ie(d, a)}`,
          note:
            D(i.type).identity && !i.cfg.identity
              ? `Turn on ${i.name}'s system-assigned managed identity first (${i.name} → Identity → System assigned → On).`
              : "",
        });
        break;
      }
      case "attach": {
        const h = {
          webApp: "webapp",
          functionApp: "functionapp",
          vm: "vm",
          vmss: "vmss",
        }[d.type];
        l("access", {
          ...g,
          title: `Attach the managed identity ${i.name} to ${d.name}`,
          where: `Open ${d.name} → Identity (or Security → Identity) → User assigned → + Add → ${i.name}`,
          cli: h
            ? `az ${h} identity assign --resource-group ${I(o.rg)} --name ${I(d.name)} --identities ${ie(i, a)}`
            : d.type === "containerApp"
              ? `az containerapp identity assign --resource-group ${I(o.rg)} --name ${I(d.name)} --user-assigned ${ie(i, a)}`
              : null,
        });
        break;
      }
      case "associate": {
        let h = null,
          b = `Open ${d.name} and select ${i.name} in its settings.`,
          P = `Attach ${i.name} to ${d.name}`,
          M = "network";
        if (
          d.type === "subnet" &&
          ["nsg", "routeTable", "natGateway"].includes(i.type)
        ) {
          const L = {
            nsg: "--network-security-group",
            routeTable: "--route-table",
            natGateway: "--nat-gateway",
          }[i.type];
          ((h = `az network vnet subnet update --resource-group ${I(o.rg)} --vnet-name ${I(o.vnet)} --name ${I(d.name)} ${L} ${ie(i, a)}`),
            (b = `Open ${i.name} → Subnets → + Associate → ${o.vnet} / ${d.name}`));
        } else
          i.type === "privateDnsZone" && d.type === "vnet"
            ? ((P = `Link the private DNS zone ${i.name} to ${d.name}`),
              (b = `Open ${i.name} → DNS Management → Virtual Network Links → + Add`),
              (h = `az network private-dns link vnet create --resource-group ${I(w.rg)} --zone-name ${I(i.name)} --name ${I("link-" + d.name)} --virtual-network ${ie(d, a)} --registration-enabled false`),
              (M = "private"))
            : i.type === "ddos" && d.type === "vnet"
              ? (h = `az network vnet update --resource-group ${I(o.rg)} --name ${I(d.name)} --ddos-protection-plan ${ie(i, a)} --ddos-protection true`)
              : i.type === "publicIp"
                ? ((b = `Choose ${i.name} as the public IP when you create (or configure the frontend of) ${d.name}.`),
                  (M = "edge"))
                : i.type === "nsg" && d.type === "nic"
                  ? (h = `az network nic update --resource-group ${I(o.rg)} --name ${I(d.name)} --network-security-group ${I(i.name)}`)
                  : i.type === "recoveryVault"
                    ? ((P = `Back up ${d.name} with ${i.name}`),
                      (b = `Open ${i.name} → + Backup → choose ${D(d.type).name} → ${d.name} → pick a backup policy.`),
                      (h =
                        d.type === "vm"
                          ? `az backup protection enable-for-vm --resource-group ${I(w.rg)} --vault-name ${I(i.name)} --vm ${ie(d, a)} --policy-name DefaultPolicy`
                          : null),
                      (M = "protect"))
                    : i.type === "wafPolicy"
                      ? ((b = `Open ${d.name} → Web application firewall → select the policy ${i.name}.`),
                        (M = "edge"))
                      : i.type === "sentinel"
                        ? ((P = `Turn on Microsoft Sentinel for ${d.name}`),
                          (b =
                            "Azure portal → Microsoft Sentinel → + Create → select the workspace."),
                          (M = "monitor"))
                        : (i.type === "alertRule" ||
                            d.type === "alertRule" ||
                            i.type === "budget") &&
                          ((P =
                            i.type === "budget"
                              ? `Send ${i.name} alerts to ${d.name}`
                              : d.type === "alertRule"
                                ? `Create alert ${d.name} on ${i.name}`
                                : `Notify ${d.name} when ${i.name} fires`),
                          (b =
                            "Azure portal → Monitor → Alerts → Alert rules → select the rule → Actions → select the action group."),
                          (M = "monitor"));
        l(M, { ...g, title: P, where: b, cli: h });
        break;
      }
      case "peering":
        l("network", {
          ...g,
          title: `Peer ${i.name} with ${d.name}`,
          where: `Open ${i.name} → Settings → Peerings → + Add (this creates both directions).`,
          cli: `az network vnet peering create --resource-group ${I(w.rg)} --name ${I(`${i.name}-to-${d.name}`)} --vnet-name ${I(i.name)} --remote-vnet ${ie(d, a)} --allow-vnet-access
az network vnet peering create --resource-group ${I(o.rg)} --name ${I(`${d.name}-to-${i.name}`)} --vnet-name ${I(d.name)} --remote-vnet ${ie(i, a)} --allow-vnet-access`,
        });
        break;
      case "integration":
        l("private", {
          ...g,
          title: `Connect ${i.name} to the subnet ${d.name} (VNet integration)`,
          where: `Open ${i.name} → Settings → Networking → Outbound traffic: Virtual network integration → Add → ${o.vnet} / ${d.name}`,
          cli:
            i.type === "webApp" || i.type === "functionApp"
              ? `az ${i.type === "webApp" ? "webapp" : "functionapp"} vnet-integration add --resource-group ${I(w.rg)} --name ${I(i.name)} --vnet ${I(o.vnet)} --subnet ${I(d.name)}`
              : null,
          note: "The subnet must be empty and delegated to Microsoft.Web/serverFarms.",
        });
        break;
      case "monitor":
        l("monitor", {
          ...g,
          title:
            d.type === "appInsights"
              ? `Send ${i.name}'s telemetry to Application Insights ${d.name}`
              : `Send ${i.name}'s logs and metrics to ${d.name}`,
          where:
            d.type === "appInsights"
              ? `Open ${i.name} → Monitoring → Application Insights → Turn on → select ${d.name}`
              : `Open ${i.name} → Monitoring → Diagnostic settings → + Add diagnostic setting → All logs + AllMetrics → Send to Log Analytics workspace ${d.name}`,
          cli:
            d.type === "logAnalytics"
              ? `az monitor diagnostic-settings create --name ${I("to-" + d.name)} --resource ${ie(i, a)} --workspace ${ie(d, a)} --logs '[{"categoryGroup":"allLogs","enabled":true}]' --metrics '[{"category":"AllMetrics","enabled":true}]'`
              : null,
        });
        break;
      case "traffic": {
        const h = D(i.type);
        let b = `Configure ${i.name} with ${d.name}'s endpoint (app setting / environment variable), and allow it in ${d.name}'s networking rules.`;
        (h.external &&
          i.type === "internet" &&
          (b = `Publish ${d.name}: point your domain's DNS record (CNAME) at it and add a TLS certificate.`),
          (i.type === "onprem" || d.type === "onprem") &&
            (b =
              "Create a site-to-site connection on the VPN gateway (or ExpressRoute) to the local network gateway, using a shared key."),
          (i.type === "frontDoor" ||
            i.type === "appGateway" ||
            i.type === "lb" ||
            i.type === "apim") &&
            (b = `In ${i.name}, add ${d.name} as a backend / origin and set up a health probe.`),
          i.type === "cicd" &&
            (b = `In ${i.name}, sign in to Azure with workload identity federation (OIDC) and deploy to ${d.name}.`),
          ["sqlDb", "sqlServer"].includes(d.type) &&
            (b = `Give ${i.name} access in the database (CREATE USER [${i.name}] FROM EXTERNAL PROVIDER) and use a passwordless connection string.`),
          l("traffic", {
            ...g,
            title: `${i.name} → ${d.name}${u.label ? ` (${u.label})` : ""}`,
            where: b,
            cli: null,
          }));
        break;
      }
    }
  }
  const A = br
    .map((u) => ({ ...u, steps: c.filter((i) => i.phase === u.id) }))
    .filter((u) => u.steps.length);
  let k = 0;
  for (const u of A) for (const i of u.steps) i.n = ++k;
  return A;
}
function Rn(e, t) {
  var a;
  const s = [
    `# ${e.name || "Azure design"}: build guide`,
    "",
    "Generated by the AI Atlas Azure Design Playground. Commands are starters: replace <placeholders> and review before running.",
    "",
  ];
  for (const c of t) {
    (s.push(`## ${c.title}`, ""), c.note && s.push(c.note, ""));
    for (const l of c.steps) {
      if (
        (s.push(`### ${l.n}. ${l.title}`, "", `**Portal:** ${l.where}`, ""),
        (a = l.settings) != null && a.length)
      ) {
        s.push("| Setting | Value |", "| --- | --- |");
        for (const [m, v] of l.settings)
          s.push(`| ${m} | ${String(v).replace(/\|/g, "\\|")} |`);
        s.push("");
      }
      (l.note && s.push(`> ${l.note}`, ""),
        l.cli && s.push("```bash", l.cli, "```", ""));
    }
  }
  return s.join(`
`);
}
function _n(e, t) {
  const s = [
    "#!/usr/bin/env bash",
    `# ${e.name || "Azure design"}: starter Azure CLI script from the AI Atlas Azure Design Playground.`,
    "# Review every command and replace <placeholders> before running. Run: az login",
    "set -euo pipefail",
    "",
  ];
  for (const a of t) {
    const c = a.steps.filter((l) => l.cli);
    if (c.length) {
      s.push(`# ---- ${a.title} ----`);
      for (const l of c) s.push(`# ${l.n}. ${l.title}`, l.cli, "");
    }
  }
  return s.join(`
`);
}
const S = (e, t, s = {}, a = [], c) => ({ t: e, n: t, c: s, k: a, ref: t });
function gt(e, t, s) {
  const a = [],
    c = new Map(),
    l = (x, A) => {
      const k = {
        id: Re(),
        type: x.t,
        name: x.n,
        parent: A,
        x: 0,
        y: 0,
        cfg: { ...Cn(x.t), ...x.c },
      };
      (a.push(k), c.set(x.ref, k));
      for (const u of x.k) l(u, k.id);
    };
  for (const x of t) l(x, null);
  const m = s.map(([x, A, k, u = {}]) => ({
    ...Ce(c.get(x), c.get(A), k),
    ...u,
  }));
  let v = { name: e, nodes: a, edges: m };
  for (const x of Ln(v))
    x.fix && /not sending logs|No budget/.test(x.title) && (v = x.fix(v));
  return { ...v, nodes: Tn(v.nodes, { byType: !0 }) };
}
const wr = [
    {
      id: "webapp",
      name: "Secure web app + SQL",
      blurb:
        "Front Door → App Service with VNet integration, Azure SQL and Key Vault behind private endpoints, managed identity, monitoring.",
      level: "Beginner",
      make: () =>
        gt(
          "Secure web app + SQL",
          [
            S("internet", "Customers"),
            S("tenant", "Contoso", {}, [
              S("group", "grp-shop-admins"),
              S("user", "Alex Kim", { upn: "alex@contoso.com" }),
              S("subscription", "sub-shop-prod", {}, [
                S("budget", "budget-shop"),
                S("resourceGroup", "rg-shop-prod", { region: "eastus" }, [
                  S("frontDoor", "afd-shop"),
                  S("vnet", "vnet-shop-prod", { space: "10.10.0.0/16" }, [
                    S("subnet", "snet-app-integration", {
                      prefix: "10.10.1.0/24",
                      delegation: "Microsoft.Web/serverFarms (App Service)",
                    }),
                    S(
                      "subnet",
                      "snet-private-endpoints",
                      { prefix: "10.10.2.0/24" },
                      [
                        S("privateEndpoint", "pep-sql"),
                        S("privateEndpoint", "pep-kv"),
                      ],
                    ),
                  ]),
                  S("appServicePlan", "asp-shop-prod", { sku: "P1v3" }, [
                    S("webApp", "app-shop-web", { identity: !0 }),
                  ]),
                  S(
                    "sqlServer",
                    "sql-shop-prod",
                    { publicAccess: !1, admin: "grp-shop-admins" },
                    [S("sqlDb", "sqldb-shop")],
                  ),
                  S("keyVault", "kv-shop-prod", { publicAccess: !1 }),
                  S("privateDnsZone", "privatelink.database.windows.net"),
                  S("privateDnsZone", "privatelink.vaultcore.azure.net"),
                  S("logAnalytics", "log-shop-prod"),
                  S("appInsights", "appi-shop"),
                ]),
              ]),
            ]),
          ],
          [
            ["Customers", "afd-shop", "traffic"],
            ["afd-shop", "app-shop-web", "traffic"],
            ["app-shop-web", "snet-app-integration", "integration"],
            ["app-shop-web", "sqldb-shop", "traffic"],
            ["pep-sql", "sql-shop-prod", "privateLink"],
            ["pep-kv", "kv-shop-prod", "privateLink"],
            ["privatelink.database.windows.net", "vnet-shop-prod", "associate"],
            ["privatelink.vaultcore.azure.net", "vnet-shop-prod", "associate"],
            [
              "app-shop-web",
              "kv-shop-prod",
              "rbac",
              { role: "Key Vault Secrets User" },
            ],
            ["app-shop-web", "appi-shop", "monitor"],
            ["app-shop-web", "log-shop-prod", "monitor"],
            ["sql-shop-prod", "log-shop-prod", "monitor"],
            ["Alex Kim", "grp-shop-admins", "member"],
            [
              "grp-shop-admins",
              "rg-shop-prod",
              "rbac",
              { role: "Contributor" },
            ],
          ],
        ),
    },
    {
      id: "hubspoke",
      name: "Hub-and-spoke network",
      blurb:
        "A hub VNet with Azure Firewall, Bastion and a VPN gateway to the office, peered to a workload spoke with VMs.",
      level: "Intermediate",
      make: () =>
        gt(
          "Hub-and-spoke network",
          [
            S("onprem", "Head office", { ranges: "192.168.0.0/16" }),
            S("tenant", "Contoso", {}, [
              S("group", "grp-network-admins"),
              S("mgmtGroup", "mg-contoso", {}, [
                S("policy", "pol-allowed-regions"),
                S(
                  "subscription",
                  "sub-connectivity",
                  { env: "Shared / platform" },
                  [
                    S(
                      "resourceGroup",
                      "rg-hub-network",
                      { region: "westeurope" },
                      [
                        S("vnet", "vnet-hub", { space: "10.0.0.0/16" }, [
                          S(
                            "subnet",
                            "AzureFirewallSubnet",
                            { prefix: "10.0.0.0/26" },
                            [S("firewall", "afw-hub")],
                          ),
                          S(
                            "subnet",
                            "AzureBastionSubnet",
                            { prefix: "10.0.1.0/26" },
                            [S("bastion", "bas-hub")],
                          ),
                          S(
                            "subnet",
                            "GatewaySubnet",
                            { prefix: "10.0.2.0/27" },
                            [S("vpnGateway", "vpng-hub")],
                          ),
                        ]),
                        S("firewallPolicy", "afwp-hub"),
                        S("publicIp", "pip-afw"),
                        S("publicIp", "pip-bastion"),
                        S("publicIp", "pip-vpng"),
                        S("localGateway", "lgw-head-office"),
                        S("logAnalytics", "log-platform"),
                      ],
                    ),
                  ],
                ),
                S("subscription", "sub-app-prod", {}, [
                  S("resourceGroup", "rg-spoke-app", { region: "westeurope" }, [
                    S("vnet", "vnet-spoke-app", { space: "10.1.0.0/16" }, [
                      S("subnet", "snet-workload", { prefix: "10.1.1.0/24" }, [
                        S("vm", "vm-app-01"),
                        S("vm", "vm-app-02", { zone: "2" }),
                      ]),
                    ]),
                    S("nsg", "nsg-workload"),
                    S("routeTable", "rt-to-firewall"),
                  ]),
                ]),
              ]),
            ]),
          ],
          [
            ["vnet-hub", "vnet-spoke-app", "peering"],
            ["afwp-hub", "afw-hub", "associate"],
            ["pip-afw", "afw-hub", "associate"],
            ["pip-bastion", "bas-hub", "associate"],
            ["pip-vpng", "vpng-hub", "associate"],
            ["Head office", "vpng-hub", "traffic"],
            ["nsg-workload", "snet-workload", "associate"],
            ["rt-to-firewall", "snet-workload", "associate"],
            ["bas-hub", "vm-app-01", "traffic"],
            ["afw-hub", "log-platform", "monitor"],
            ["grp-network-admins", "mg-contoso", "rbac", { role: "Reader" }],
            [
              "grp-network-admins",
              "rg-hub-network",
              "rbac",
              { role: "Network Contributor" },
            ],
          ],
        ),
    },
    {
      id: "aks",
      name: "AKS microservices",
      blurb:
        "Application Gateway (WAF) in front of AKS in its own subnet, pulling images from ACR and secrets from Key Vault with managed identities.",
      level: "Intermediate",
      make: () =>
        gt(
          "AKS microservices",
          [
            S("internet", "Customers"),
            S("cicd", "GitHub Actions"),
            S("tenant", "Contoso", {}, [
              S("group", "grp-platform-team"),
              S("enterpriseApp", "sp-github-deploy"),
              S("subscription", "sub-shop-prod", {}, [
                S("resourceGroup", "rg-aks-prod", { region: "northeurope" }, [
                  S("vnet", "vnet-aks-prod", { space: "10.20.0.0/16" }, [
                    S("subnet", "snet-appgw", { prefix: "10.20.0.0/24" }, [
                      S("appGateway", "agw-shop"),
                    ]),
                    S("subnet", "snet-aks-nodes", { prefix: "10.20.4.0/22" }, [
                      S("aks", "aks-shop", { zones: "zonal", identity: !0 }),
                    ]),
                    S(
                      "subnet",
                      "snet-private-endpoints",
                      { prefix: "10.20.8.0/24" },
                      [
                        S("privateEndpoint", "pep-acr"),
                        S("privateEndpoint", "pep-kv-aks"),
                      ],
                    ),
                  ]),
                  S("nsg", "nsg-aks-nodes"),
                  S("publicIp", "pip-agw"),
                  S("wafPolicy", "waf-shop"),
                  S("acr", "crshopprod01", {
                    sku: "Premium",
                    publicAccess: !1,
                  }),
                  S("keyVault", "kv-aks-prod", { publicAccess: !1 }),
                  S("privateDnsZone", "privatelink.azurecr.io"),
                  S("privateDnsZone", "privatelink.vaultcore.azure.net"),
                  S("managedIdentity", "id-orders-workload"),
                  S("logAnalytics", "log-aks-prod"),
                ]),
              ]),
            ]),
          ],
          [
            ["Customers", "agw-shop", "traffic"],
            ["pip-agw", "agw-shop", "associate"],
            ["waf-shop", "agw-shop", "associate"],
            ["agw-shop", "aks-shop", "traffic"],
            ["aks-shop", "crshopprod01", "rbac", { role: "AcrPull" }],
            ["nsg-aks-nodes", "snet-aks-nodes", "associate"],
            ["pep-acr", "crshopprod01", "privateLink"],
            ["pep-kv-aks", "kv-aks-prod", "privateLink"],
            ["privatelink.azurecr.io", "vnet-aks-prod", "associate"],
            ["privatelink.vaultcore.azure.net", "vnet-aks-prod", "associate"],
            [
              "id-orders-workload",
              "kv-aks-prod",
              "rbac",
              { role: "Key Vault Secrets User" },
            ],
            ["GitHub Actions", "aks-shop", "traffic", { label: "deploy" }],
            [
              "sp-github-deploy",
              "rg-aks-prod",
              "rbac",
              { role: "Contributor" },
            ],
            [
              "grp-platform-team",
              "aks-shop",
              "rbac",
              { role: "Azure Kubernetes Service RBAC Cluster Admin" },
            ],
            ["aks-shop", "log-aks-prod", "monitor"],
            ["agw-shop", "log-aks-prod", "monitor"],
          ],
        ),
    },
    {
      id: "ai",
      name: "AI chat app (RAG)",
      blurb:
        "A container app that answers questions over your documents with Azure AI Foundry, AI Search, Blob storage and Cosmos DB: private endpoints everywhere, passwordless with managed identity.",
      level: "Intermediate",
      make: () =>
        gt(
          "AI chat app (RAG)",
          [
            S("internet", "Employees"),
            S("tenant", "Contoso", {}, [
              S("group", "grp-ai-devs"),
              S("subscription", "sub-ai-prod", {}, [
                S("resourceGroup", "rg-ai-chat", { region: "swedencentral" }, [
                  S("vnet", "vnet-ai-chat", { space: "10.30.0.0/16" }, [
                    S(
                      "subnet",
                      "snet-apps",
                      {
                        prefix: "10.30.0.0/23",
                        delegation:
                          "Microsoft.App/environments (Container Apps)",
                      },
                      [
                        S("containerEnv", "cae-ai", {}, [
                          S("containerApp", "ca-chat-api", {
                            identity: !0,
                            image: "crchat01.azurecr.io/chat-api:1.0",
                          }),
                        ]),
                      ],
                    ),
                    S(
                      "subnet",
                      "snet-private-endpoints",
                      { prefix: "10.30.4.0/24" },
                      [
                        S("privateEndpoint", "pep-aif"),
                        S("privateEndpoint", "pep-srch"),
                        S("privateEndpoint", "pep-st"),
                        S("privateEndpoint", "pep-cosmos"),
                      ],
                    ),
                  ]),
                  S("aiFoundry", "aif-chat", { publicAccess: !1 }),
                  S("aiSearch", "srch-docs", {
                    publicAccess: !1,
                    identity: !0,
                  }),
                  S("storageAccount", "stchatdocs01", { publicAccess: !1 }, [
                    S("blobContainer", "documents"),
                  ]),
                  S("cosmos", "cosmos-chat-history", { publicAccess: !1 }),
                  S(
                    "privateDnsZone",
                    "privatelink.cognitiveservices.azure.com",
                  ),
                  S("privateDnsZone", "privatelink.search.windows.net"),
                  S("privateDnsZone", "privatelink.blob.core.windows.net"),
                  S("privateDnsZone", "privatelink.documents.azure.com"),
                  S("logAnalytics", "log-ai-chat"),
                  S("appInsights", "appi-ai-chat"),
                ]),
              ]),
            ]),
          ],
          [
            ["Employees", "ca-chat-api", "traffic"],
            ["pep-aif", "aif-chat", "privateLink"],
            ["pep-srch", "srch-docs", "privateLink"],
            ["pep-st", "stchatdocs01", "privateLink"],
            ["pep-cosmos", "cosmos-chat-history", "privateLink"],
            [
              "privatelink.cognitiveservices.azure.com",
              "vnet-ai-chat",
              "associate",
            ],
            ["privatelink.search.windows.net", "vnet-ai-chat", "associate"],
            ["privatelink.blob.core.windows.net", "vnet-ai-chat", "associate"],
            ["privatelink.documents.azure.com", "vnet-ai-chat", "associate"],
            ["cae-ai", "log-ai-chat", "monitor"],
            ["ca-chat-api", "aif-chat", "traffic"],
            ["ca-chat-api", "srch-docs", "traffic"],
            ["ca-chat-api", "cosmos-chat-history", "traffic"],
            ["ca-chat-api", "aif-chat", "rbac", { role: "Azure AI User" }],
            [
              "ca-chat-api",
              "srch-docs",
              "rbac",
              { role: "Search Index Data Reader" },
            ],
            [
              "ca-chat-api",
              "cosmos-chat-history",
              "rbac",
              { role: "Cosmos DB Built-in Data Contributor" },
            ],
            ["srch-docs", "documents", "traffic", { label: "indexer" }],
            [
              "srch-docs",
              "stchatdocs01",
              "rbac",
              { role: "Storage Blob Data Reader" },
            ],
            ["ca-chat-api", "appi-ai-chat", "monitor"],
            ["grp-ai-devs", "rg-ai-chat", "rbac", { role: "Contributor" }],
          ],
        ),
    },
  ],
  Nt = () => ({ name: "My Azure design", nodes: [], edges: [] }),
  Ie = (e) =>
    String(e ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;"),
  jt = (e, t) => (e.length > t ? e.slice(0, t - 1) + "…" : e);
function xr(e, t) {
  const s = Tt(t) || { x: 0, y: 0, w: 400, h: 200 },
    a = 40;
  se(e.nodes);
  const c = Math.ceil(s.w + a * 2),
    l = Math.ceil(s.h + a * 2 + 30),
    m = [];
  (m.push(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${c}" height="${l}" viewBox="${s.x - a} ${s.y - a - 30} ${c} ${l}" font-family="Segoe UI, Helvetica, Arial, sans-serif">`,
  ),
    m.push("<defs>"));
  for (const [k, u] of Object.entries(ne))
    m.push(
      `<marker id="a-${k}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${u.color}"/></marker>`,
    );
  for (const k of Object.values(Te))
    m.push(
      `<linearGradient id="g-${k.id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${k.color2}"/><stop offset="1" stop-color="${k.color}"/></linearGradient>`,
    );
  (m.push("</defs>"),
    m.push(
      `<rect x="${s.x - a}" y="${s.y - a - 30}" width="${c}" height="${l}" fill="#f6f9fc"/>`,
    ),
    m.push(
      `<text x="${s.x - a + 20}" y="${s.y - a - 4}" font-size="15" font-weight="700" fill="#13202f">${Ie(e.name || "Azure design")}</text>`,
    ));
  const v = (k, u, i, d) => {
      const w = D(k.type).cat;
      return `<rect x="${u}" y="${i}" width="${d}" height="${d}" rx="${d * 0.26}" fill="url(#g-${w})"/><g transform="translate(${u + d * 0.17} ${i + d * 0.17}) scale(${(d * 0.66) / 24})"><path d="${Nn(k.type)}" fill="none" stroke="#fff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></g>`;
    },
    x = e.nodes
      .filter((k) => Y(k.type))
      .sort((k, u) => t.get(k.id).depth - t.get(u.id).depth);
  for (const k of x) {
    const u = t.get(k.id),
      i = yn[k.type] || yn._;
    (m.push(
      `<rect x="${u.x}" y="${u.y}" width="${u.w}" height="${u.h}" rx="14" fill="${i.fill}" stroke="${i.stroke}" stroke-width="${i.width}" ${i.dash ? `stroke-dasharray="${i.dash}"` : ""}/>`,
    ),
      m.push(v(k, u.x + 12, u.y + 11, 26)),
      m.push(
        `<text x="${u.x + 46}" y="${u.y + 21}" font-size="9" font-weight="700" letter-spacing=".06em" fill="${i.stroke}">${Ie(D(k.type).name.toUpperCase())}</text>`,
      ),
      m.push(
        `<text x="${u.x + 46}" y="${u.y + 36}" font-size="13" font-weight="700" fill="#13202f">${Ie(jt(k.name, 46))}</text>`,
      ));
    const d = ft(k);
    if (d) {
      const w = d.length * 6.4 + 16;
      m.push(
        `<rect x="${u.x + u.w - w - 12}" y="${u.y + 14}" width="${w}" height="20" rx="10" fill="#fff" stroke="${i.stroke}" stroke-opacity=".35"/><text x="${u.x + u.w - w / 2 - 12}" y="${u.y + 28}" text-anchor="middle" font-size="10.5" font-family="Consolas, monospace" fill="#33465c">${Ie(d)}</text>`,
      );
    }
  }
  const A = [];
  for (const k of e.edges) {
    const u = t.get(k.from),
      i = t.get(k.to);
    if (!u || !i) continue;
    const d = Rt(u, i),
      w = ne[k.kind] || ne.traffic,
      o = k.kind === "monitor" || k.kind === "associate";
    m.push(
      `<path d="${d.d}" fill="none" stroke="${w.color}" stroke-width="${o ? 1.4 : 2}" ${o ? 'stroke-opacity=".55"' : ""} ${w.dash ? `stroke-dasharray="${w.dash}"` : ""} marker-end="url(#a-${k.kind})" ${k.kind === "peering" ? `marker-start="url(#a-${k.kind})"` : ""}/>`,
    );
    const g = ["rbac", "traffic", "peering"].includes(k.kind) ? En(k) : "";
    if (g) {
      const h = g.length * 6 + 14;
      A.push(
        `<rect x="${d.mid.x - h / 2}" y="${d.mid.y - 9}" width="${h}" height="18" rx="9" fill="#fff" stroke="${w.color}"/><text x="${d.mid.x}" y="${d.mid.y + 4}" text-anchor="middle" font-size="10" font-weight="600" fill="${w.color}">${Ie(g)}</text>`,
      );
    }
  }
  for (const k of e.nodes.filter((u) => !Y(u.type))) {
    const u = t.get(k.id);
    (m.push(
      `<rect x="${u.x}" y="${u.y}" width="${u.w}" height="${u.h}" rx="12" fill="#fff" stroke="#cfdcec"/>`,
    ),
      m.push(v(k, u.x + 11, u.y + 12, 36)),
      m.push(
        `<text x="${u.x + 56}" y="${u.y + 27}" font-size="12.5" font-weight="700" fill="#13202f">${Ie(jt(k.name, 18))}</text>`,
      ),
      m.push(
        `<text x="${u.x + 56}" y="${u.y + 43}" font-size="10" fill="#6a7b8f">${Ie(jt(Gt(k), 24))}</text>`,
      ));
  }
  return (
    m.push(...A),
    m.push(
      `<text x="${s.x - a + c - 20}" y="${s.y - a + l - 40}" text-anchor="end" font-size="10" fill="#8b9ab0">Designed with AI Atlas · aiatlas.codefirsttech.ai</text>`,
    ),
    m.push("</svg>"),
    { svg: m.join(""), w: c, h: l, head: qe }
  );
}
function Ar(e, t, s) {
  const { svg: a, w: c, h: l } = xr(e, t),
    m = Math.min(2, 8e3 / Math.max(c, l)),
    v = new Image();
  ((v.onload = () => {
    const x = document.createElement("canvas");
    ((x.width = Math.round(c * m)), (x.height = Math.round(l * m)));
    const A = x.getContext("2d");
    (A.scale(m, m), A.drawImage(v, 0, 0), x.toBlob((k) => k && et(k, s)));
  }),
    (v.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(a)));
}
function et(e, t) {
  const s = document.createElement("a");
  ((s.href = URL.createObjectURL(e)),
    (s.download = t),
    document.body.appendChild(s),
    s.click(),
    s.remove(),
    setTimeout(() => URL.revokeObjectURL(s.href), 2e3));
}
const Dt = "cft-atlas:playground:v1",
  wn = "cft-atlas:playground:prefs",
  Pt = (e, t) => {
    try {
      return JSON.parse(localStorage.getItem(e)) ?? t;
    } catch {
      return t;
    }
  },
  xn = (e, t) => {
    try {
      localStorage.setItem(e, JSON.stringify(t));
    } catch {}
  },
  An = (e) =>
    e &&
    Array.isArray(e.nodes) &&
    Array.isArray(e.edges) &&
    e.nodes.every((t) => t.id && It.some((s) => s.id === t.type));
function W({ type: e, size: t = 36 }) {
  const s = Te[D(e).cat];
  return n.jsx("span", {
    className: "pg-tile",
    style: { "--c1": s.color2, "--c2": s.color, width: t, height: t },
    "aria-hidden": "true",
    children: n.jsx("svg", {
      viewBox: "0 0 24 24",
      children: n.jsx("path", { d: Nn(e) }),
    }),
  });
}
const B = ({ d: e, size: t = 16 }) =>
    n.jsx("svg", {
      className: "pg-ico",
      width: t,
      height: t,
      viewBox: "0 0 24 24",
      "aria-hidden": "true",
      children: n.jsx("path", { d: e }),
    }),
  R = {
    undo: "M9 14 4 9l5-5 M4 9h10.5a5.5 5.5 0 0 1 0 11H11",
    redo: "M15 14l5-5-5-5 M20 9H9.5a5.5 5.5 0 0 0 0 11H13",
    tidy: "M4 4h7v7H4z M13 4h7v7h-7z M4 13h7v7H4z M13 13h7v7h-7z",
    plus: "M12 5v14 M5 12h14",
    minus: "M5 12h14",
    full: "M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5",
    guide: "M5 4h11l3 3v13H5z M9 9h6 M9 13h6 M9 17h4",
    check:
      "M12 3 20 6.5V12c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6.5z M8.5 12l2.5 2.5L15.5 10",
    template: "M4 4h16v6H4z M4 14h7v6H4z M14 14h6v6h-6z",
    down: "M12 4v11 M7 10l5 5 5-5 M5 20h14",
    speaker: "M4 9h4l5-4v14l-5-4H4z M16 8.5a5 5 0 0 1 0 7",
    mute: "M4 9h4l5-4v14l-5-4H4z M16.5 9.5l5 5 M21.5 9.5l-5 5",
    back: "M15 5l-7 7 7 7",
    trash: "M5 7h14 M10 7V4h4v3 M7 7l1 13h8l1-13",
    copy: "M8 8h12v12H8z M4 16V4h12",
    x: "M6 6l12 12 M18 6 6 18",
    search: "M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13z M15.5 15.5 20 20",
    tag: "M4 12.5V5a1 1 0 0 1 1-1h7.5l8 8-8.5 8.5z M8.5 8.5h.1",
    tree: "M5 4h5v4H5z M14 10h5v4h-5z M14 17h5v4h-5z M7.5 8v11h6.5 M7.5 12h6.5",
    sliders: "M5 4v16 M12 4v16 M19 4v16 M3 15h4 M10 8h4 M17 13h4",
    info: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 11v5 M12 7.5h.1",
  };
function Rr({ prefs: e }) {
  const [t, s] = j.useState(() => {
      const r = Pt(Dt, null),
        p = An(r) ? r : Nt();
      return {
        past: [],
        present: { ...p, nodes: fn(p.nodes) },
        future: [],
        key: null,
        t: 0,
      };
    }),
    a = t.present,
    c = j.useRef(a);
  c.current = a;
  const l = j.useCallback((r, p = {}) => {
      const y = r.nodes ? { ...r, nodes: fn(r.nodes, p.pin) } : r;
      s(($) => {
        const C = Date.now();
        return p.key && $.key === p.key && C - $.t < 1500
          ? { ...$, present: y, t: C }
          : {
              past: [...$.past.slice(-99), p.base || $.present],
              present: y,
              future: [],
              key: p.key || null,
              t: C,
            };
      });
    }, []),
    m = j.useCallback((r) => s((p) => ({ ...p, present: r })), []),
    v = j.useCallback(
      () =>
        s((r) =>
          r.past.length
            ? {
                past: r.past.slice(0, -1),
                present: r.past[r.past.length - 1],
                future: [r.present, ...r.future],
                key: null,
              }
            : r,
        ),
      [],
    ),
    x = j.useCallback(
      () =>
        s((r) =>
          r.future.length
            ? {
                past: [...r.past, r.present],
                present: r.future[0],
                future: r.future.slice(1),
                key: null,
              }
            : r,
        ),
      [],
    );
  j.useEffect(() => {
    const r = setTimeout(() => xn(Dt, a), 300);
    return () => clearTimeout(r);
  }, [a]);
  const [A, k] = j.useState(() => ({
    voice: !0,
    labels: !0,
    coach: !0,
    ...Pt(wn, {}),
  }));
  j.useEffect(() => xn(wn, A), [A]);
  const [u, i] = j.useState({ x: 60, y: 40, k: 0.9 }),
    d = j.useRef(u);
  d.current = u;
  const [w, o] = j.useState(null),
    [g, h] = j.useState("props"),
    [b, P] = j.useState(null),
    [M, L] = j.useState(null),
    [T, V] = j.useState(null),
    [_, ye] = j.useState(null),
    [K, xe] = j.useState(null),
    [Me, re] = j.useState(() => (Pt(Dt, null) ? null : "start")),
    [me, le] = j.useState(null),
    [Ht, st] = j.useState(null),
    [Hn, Ft] = j.useState(null),
    [qt, Fn] = j.useState(!1),
    [Ut, qn] = j.useState(() => window.innerWidth < 900),
    je = Ut && qt,
    [ue, te] = j.useState(null),
    ot = (r) => {
      (h(r), te("left"));
    },
    $e = j.useRef(null),
    Wt = j.useRef(null),
    Kt = j.useRef(null);
  j.useEffect(() => {
    const r = () => qn(window.innerWidth < 900);
    return (
      window.addEventListener("resize", r),
      () => window.removeEventListener("resize", r)
    );
  }, []);
  const ge = j.useMemo(() => Lt(a.nodes, b || {}), [a.nodes, b]),
    Se = j.useRef(ge);
  Se.current = ge;
  const ve = j.useMemo(() => Ln(a), [a]),
    kt = j.useMemo(() => {
      const r = new Map(),
        p = { error: 3, warn: 2, tip: 1 };
      for (const y of ve)
        for (const $ of [y.node, y.edge].filter(Boolean))
          (p[y.sev] || 0) > (p[r.get($)] || 0) && r.set($, y.sev);
      return r;
    }, [ve]),
    Z = j.useMemo(
      () => ({
        error: ve.filter((r) => r.sev === "error").length,
        warn: ve.filter((r) => r.sev === "warn").length,
        tip: ve.filter((r) => r.sev === "tip").length,
      }),
      [ve],
    ),
    it = hr(a),
    Qt = j.useRef(null),
    he = j.useCallback(
      (r, p = "error", y) => {
        if (
          (xe({ msg: r, tone: p, action: y, id: Re() }),
          clearTimeout(Qt.current),
          (Qt.current = setTimeout(() => xe(null), p === "error" ? 9e3 : 5e3)),
          p === "error" && A.voice && "speechSynthesis" in window)
        ) {
          const $ = window.speechSynthesis;
          $.cancel();
          const C = new SpeechSynthesisUtterance(
              "Not allowed. " + r.replace(/[“”]/g, ""),
            ),
            G = nr(e == null ? void 0 : e.voice);
          (G && ((C.voice = G), (C.lang = G.lang)),
            (C.rate = 1.04),
            $.speak(C));
        }
      },
      [A.voice, e == null ? void 0 : e.voice],
    );
  j.useEffect(
    () => () => {
      var r;
      return (r = window.speechSynthesis) == null ? void 0 : r.cancel();
    },
    [],
  );
  const De = (r, p) => {
      const y = $e.current.getBoundingClientRect(),
        $ = d.current;
      return { x: (r - y.left - $.x) / $.k, y: (p - y.top - $.y) / $.k };
    },
    Yt = (r, p) => {
      var $;
      const y = ($ = $e.current) == null ? void 0 : $.getBoundingClientRect();
      return y && r >= y.left && r <= y.right && p >= y.top && p <= y.bottom;
    },
    We = j.useCallback((r = 60) => {
      const p = Tt(Se.current),
        y = $e.current;
      if (!y) return;
      if (!p) return i({ x: 60, y: 40, k: 0.9 });
      const $ = y.clientWidth,
        C = y.clientHeight,
        G = Math.max(0.25, Math.min(1.1, ($ - r * 2) / p.w, (C - r * 2) / p.h));
      i({
        k: G,
        x: ($ - p.w * G) / 2 - p.x * G,
        y: Math.max(r, (C - p.h * G) / 2) - p.y * G,
      });
    }, []),
    Ke = (r) => {
      const p = Se.current.get(r),
        y = $e.current;
      if (!p || !y) return;
      const $ = Math.max(d.current.k, 0.7);
      i({
        k: $,
        x: y.clientWidth / 2 - (p.x + p.w / 2) * $,
        y: y.clientHeight / 2 - (p.y + Math.min(p.h, 300) / 2) * $,
      });
    },
    Ve = (r, p, y) => {
      const $ = $e.current,
        C = d.current,
        G = Math.max(0.2, Math.min(2.2, C.k * r)),
        F = $.getBoundingClientRect(),
        E = p != null ? p - F.left : $.clientWidth / 2,
        U = y != null ? y - F.top : $.clientHeight / 2;
      i({ k: G, x: E - ((E - C.x) * G) / C.k, y: U - ((U - C.y) * G) / C.k });
    };
  j.useEffect(() => {
    const r = setTimeout(() => We(), 50);
    return () => clearTimeout(r);
  }, []);
  const ze = j.useRef(new Map()),
    Be = j.useRef(null);
  (j.useEffect(() => {
    const r = (y) => {
        if (
          !ze.current.has(y.pointerId) ||
          (ze.current.set(y.pointerId, { x: y.clientX, y: y.clientY }),
          ze.current.size !== 2)
        )
          return;
        const [$, C] = [...ze.current.values()],
          G = Math.hypot($.x - C.x, $.y - C.y),
          F = ($.x + C.x) / 2,
          E = ($.y + C.y) / 2;
        (Be.current &&
          G > 0 &&
          (Ve(G / Be.current.d, F, E),
          i((U) => ({
            ...U,
            x: U.x + F - Be.current.mx,
            y: U.y + E - Be.current.my,
          }))),
          (Be.current = { d: G, mx: F, my: E }));
      },
      p = (y) => {
        (ze.current.delete(y.pointerId),
          ze.current.size < 2 && (Be.current = null));
      };
    return (
      window.addEventListener("pointermove", r),
      window.addEventListener("pointerup", p),
      window.addEventListener("pointercancel", p),
      () => {
        (window.removeEventListener("pointermove", r),
          window.removeEventListener("pointerup", p),
          window.removeEventListener("pointercancel", p));
      }
    );
  }),
    j.useEffect(() => {
      const r = $e.current;
      if (!r) return;
      const p = (y) => {
        (y.preventDefault(),
          y.ctrlKey || y.metaKey
            ? Ve(Math.exp(-y.deltaY * 0.0022), y.clientX, y.clientY)
            : i(($) => ({
                ...$,
                x: $.x - (y.shiftKey ? y.deltaY : y.deltaX),
                y: $.y - (y.shiftKey ? 0 : y.deltaY),
              })));
      };
      return (
        r.addEventListener("wheel", p, { passive: !1 }),
        () => r.removeEventListener("wheel", p)
      );
    }));
  const ct = (r, p) => {
      const y = (C) => r(C),
        $ = (C) => {
          (window.removeEventListener("pointermove", y),
            window.removeEventListener("pointerup", $),
            window.removeEventListener("pointercancel", $),
            p(C));
        };
      (window.addEventListener("pointermove", y),
        window.addEventListener("pointerup", $),
        window.addEventListener("pointercancel", $));
    },
    lt = (r, p, y, $, C, G, F) => {
      const E = c.current,
        U = Dn(p, E.nodes, Se.current, y),
        H = (ae) =>
          ((ae == null ? void 0 : ae.id) || null) === C ||
          He(r, ae, E.nodes, $).ok;
      let Q = U;
      if (U && !H(U)) {
        const { byId: ae } = se(E.nodes),
          Pe = nt(U.id, ae).find(H);
        Pe && (Q = Pe);
      }
      const oe = H(Q) ? { ok: !0 } : He(r, U, E.nodes, $);
      return {
        id: (Q == null ? void 0 : Q.id) || null,
        ok: oe.ok,
        msg: oe.msg,
        sx: G,
        sy: F,
        label: oe.ok
          ? Q
            ? `Into ${Q.name}`
            : "On the board"
          : "Not allowed here",
      };
    },
    Zt = (r, p) => {
      if (r.button !== 0 || me) return;
      (r.stopPropagation(), o({ kind: "node", id: p.id }));
      const y = c.current,
        $ = Se.current,
        C = De(r.clientX, r.clientY),
        G = $.get(p.id),
        { kids: F } = se(y.nodes),
        E = new Set(rt(p.id, F)),
        U = new Map(
          [...$]
            .filter(([Q]) => !E.has(Q))
            .map(([Q, oe]) => [Q, { w: oe.w, h: oe.h }]),
        ),
        H = {
          start: y,
          grab: { x: C.x - G.x, y: C.y - G.y },
          origin: At(p.parent, $),
          sx: r.clientX,
          sy: r.clientY,
          moved: !1,
          fb: null,
        };
      ((Kt.current = H),
        ct(
          (Q) => {
            if (!H.moved && Math.hypot(Q.clientX - H.sx, Q.clientY - H.sy) < 4)
              return;
            H.moved || ((H.moved = !0), P({ skip: p.id, frozen: U }));
            const oe = De(Q.clientX, Q.clientY),
              ae = oe.x - H.grab.x - H.origin.x,
              Pe = oe.y - H.grab.y - H.origin.y;
            (m({
              ...c.current,
              nodes: c.current.nodes.map((Oe) =>
                Oe.id === p.id ? { ...Oe, x: ae, y: Pe } : Oe,
              ),
            }),
              (H.fb = lt(
                p.type,
                oe,
                E,
                p.id,
                p.parent || null,
                Q.clientX,
                Q.clientY,
              )),
              L(H.fb));
          },
          (Q) => {
            if (((Kt.current = null), L(null), P(null), !H.moved)) return;
            const oe = De(Q.clientX, Q.clientY),
              ae =
                H.fb ||
                lt(p.type, oe, E, p.id, p.parent || null, Q.clientX, Q.clientY);
            if (!ae.ok) {
              (m(H.start), he(ae.msg));
              return;
            }
            const Pe = { x: oe.x - H.grab.x, y: oe.y - H.grab.y },
              Oe = At(ae.id, Lt(H.start.nodes)),
              on = {
                ...c.current,
                nodes: c.current.nodes.map((Ze) =>
                  Ze.id === p.id
                    ? {
                        ...Ze,
                        parent: ae.id,
                        x: Math.max(0, Math.round(Pe.x - Oe.x)),
                        y: Math.max(0, Math.round(Pe.y - Oe.y)),
                      }
                    : Ze,
                ),
              };
            (l(on, { base: H.start, pin: p.id }),
              ae.id !== (p.parent || null) &&
                he(
                  `Moved ${p.name} into ${ae.id ? on.nodes.find((Ze) => Ze.id === ae.id).name : "the board"}.`,
                  "ok",
                ));
          },
        ));
    },
    wt = (r, p, y) => {
      const $ = c.current,
        C = mt(r, p, $.nodes, y ? { x: y.x, y: y.y } : {});
      return (
        l({ ...$, nodes: [...$.nodes, C] }, { pin: C.id }),
        xe((G) => ((G == null ? void 0 : G.tone) === "error" ? null : G)),
        o({ kind: "node", id: C.id }),
        h("props"),
        C
      );
    },
    Xt = (r) => {
      je && te(null);
      const p = c.current,
        { byId: y } = se(p.nodes),
        $ = (w == null ? void 0 : w.kind) === "node" ? y.get(w.id) : null;
      let G = ($ ? [$, ...nt($.id, y)] : []).find(
        (E) => Y(E.type) && He(r, E, p.nodes).ok,
      );
      if (
        (G ||
          (G = [...p.nodes]
            .reverse()
            .find((E) => Y(E.type) && He(r, E, p.nodes).ok)),
        G)
      ) {
        const E = wt(r, G.id);
        setTimeout(() => Ke(E.id), 30);
        return;
      }
      if (He(r, null, p.nodes).ok) {
        const E = Tt(Se.current),
          U = wt(
            r,
            null,
            E
              ? {
                  x: Math.round(
                    D(r).external ? E.x - de - 120 : E.x + E.w + 80,
                  ),
                  y: Math.round(E.y),
                }
              : { x: 0, y: 0 },
          );
        setTimeout(() => Ke(U.id), 30);
        return;
      }
      he(He(r, $ && Y($.type) ? $ : null, p.nodes).msg);
    },
    Un = (r, p) => {
      if (r.button !== 0) return;
      r.preventDefault();
      const y = { sx: r.clientX, sy: r.clientY, moved: !1, fb: null };
      ct(
        ($) => {
          (!y.moved && Math.hypot($.clientX - y.sx, $.clientY - y.sy) < 5) ||
            (!y.moved && je && te(null),
            (y.moved = !0),
            V({ type: p, sx: $.clientX, sy: $.clientY }),
            Yt($.clientX, $.clientY)
              ? ((y.fb = lt(
                  p,
                  De($.clientX, $.clientY),
                  new Set(),
                  null,
                  void 0,
                  $.clientX,
                  $.clientY,
                )),
                L(y.fb))
              : ((y.fb = null), L(null)));
        },
        ($) => {
          var U;
          if ((V(null), L(null), !y.moved)) return Xt(p);
          if (!Yt($.clientX, $.clientY)) return;
          const C = De($.clientX, $.clientY),
            G = lt(p, C, new Set(), null, void 0, $.clientX, $.clientY);
          if (!G.ok) return he(G.msg);
          const F = At(G.id, Se.current),
            E = Y(p) ? ((U = D(p).min) == null ? void 0 : U[0]) || 240 : de;
          wt(p, G.id, {
            x: Math.max(0, Math.round(C.x - F.x - Math.min(E / 2, 60))),
            y: Math.max(0, Math.round(C.y - F.y - 20)),
          });
        },
      );
    },
    Jt = (r, p) => {
      if (r.button !== 0) return;
      (r.stopPropagation(), r.preventDefault());
      const y = { to: null, res: null };
      (o({ kind: "node", id: p.id }),
        ye({ from: p.id, wp: De(r.clientX, r.clientY) }),
        ct(
          ($) => {
            var E;
            const C = De($.clientX, $.clientY),
              G = c.current,
              F = sr(C, G.nodes, Se.current, new Set([p.id]));
            ((y.to = F),
              (y.res = F
                ? Pn(
                    G.nodes.find((U) => U.id === p.id),
                    F,
                    G.edges,
                  )
                : null),
              ye({
                from: p.id,
                wp: C,
                to: F == null ? void 0 : F.id,
                ok: !!((E = y.res) != null && E.kinds),
                text: y.res
                  ? y.res.kinds
                    ? ne[y.res.kinds[0]].name
                    : "Not allowed"
                  : null,
                sx: $.clientX,
                sy: $.clientY,
              }));
          },
          () => {
            if ((ye(null), !y.to || !y.res)) return;
            if (!y.res.kinds) return he(y.res.msg);
            const $ = c.current,
              C = y.res.kinds[0],
              G = Ce(y.res.from, y.res.to, C);
            let F = $.nodes;
            const E = y.res.from;
            let U = "";
            (C === "rbac" &&
              D(E.type).identity &&
              !E.cfg.identity &&
              !$.edges.some((H) => H.kind === "attach" && H.to === E.id) &&
              ((F = F.map((H) =>
                H.id === E.id ? { ...H, cfg: { ...H.cfg, identity: !0 } } : H,
              )),
              (U = ` Turned on ${E.name}'s system-assigned managed identity so it can use the role.`)),
              l({ ...$, nodes: F, edges: [...$.edges, G] }),
              o({ kind: "edge", id: G.id }),
              h("props"),
              he(
                `${ne[C].name}: ${y.res.from.name} → ${y.res.to.name}.${U}`,
                "ok",
              ));
          },
        ));
    },
    en = (r, p) => {
      if (r.button !== 0 && r.button !== 1) return;
      me && le(null);
      const y = { sx: r.clientX, sy: r.clientY, v: d.current, moved: !1 };
      ct(
        ($) => {
          if (ze.current.size > 1) {
            ((y.moved = !0), (y.v = null));
            return;
          }
          (!y.moved && Math.hypot($.clientX - y.sx, $.clientY - y.sy) < 3) ||
            (y.v || ((y.v = d.current), (y.sx = $.clientX), (y.sy = $.clientY)),
            (y.moved = !0),
            i({
              ...y.v,
              x: y.v.x + $.clientX - y.sx,
              y: y.v.y + $.clientY - y.sy,
            }));
        },
        () => {
          y.moved || o(p ? { kind: "node", id: p } : null);
        },
      );
    },
    J =
      (w == null ? void 0 : w.kind) === "node"
        ? a.nodes.find((r) => r.id === w.id)
        : null,
    ke =
      (w == null ? void 0 : w.kind) === "edge"
        ? a.edges.find((r) => r.id === w.id)
        : null,
    dt = (r, p, y) =>
      l(
        { ...a, nodes: a.nodes.map(($) => ($.id === r ? { ...$, ...p } : $)) },
        { key: y },
      ),
    Wn = (r, p, y) => {
      const $ = a.nodes.find((C) => C.id === r);
      dt(r, { cfg: { ...$.cfg, [p]: y } }, `cfg:${r}:${p}`);
    },
    Kn = (r, p, y) =>
      l(
        { ...a, edges: a.edges.map(($) => ($.id === r ? { ...$, ...p } : $)) },
        { key: y },
      ),
    pt = () => {
      if (J) {
        const { kids: r } = se(a.nodes),
          p = rt(J.id, r).length - 1;
        (l(gr(a, [J.id])),
          o(null),
          he(
            `Deleted ${J.name}${p ? ` and ${p} item${p > 1 ? "s" : ""} inside it` : ""}.`,
            "info",
            { label: "Undo", fn: v },
          ));
      } else
        ke &&
          (l({ ...a, edges: a.edges.filter((r) => r.id !== ke.id) }), o(null));
    },
    tn = () => {
      if (!J) return;
      const r = mr(a, J.id);
      (l(r.design), o({ kind: "node", id: r.id }));
    },
    nn = () => {
      (l({ ...a, nodes: Tn(a.nodes, { byType: !0 }) }),
        setTimeout(() => We(), 30));
    },
    ut = (r, p) => {
      (l(r),
        o(null),
        re(null),
        setTimeout(() => We(), 40),
        p && he(p, "ok", { label: "Undo", fn: v }));
    };
  j.useEffect(() => {
    const r = (p) => {
      if (p.target.closest("input, textarea, select, [contenteditable]"))
        return;
      const y = p.ctrlKey || p.metaKey;
      y && p.key.toLowerCase() === "z"
        ? (p.preventDefault(), p.shiftKey ? x() : v())
        : y && p.key.toLowerCase() === "y"
          ? (p.preventDefault(), x())
          : y && p.key.toLowerCase() === "d"
            ? (p.preventDefault(), tn())
            : p.key === "Delete" || p.key === "Backspace"
              ? w && (p.preventDefault(), pt())
              : p.key === "Escape"
                ? (o(null), re(null))
                : p.key === "F2" && J
                  ? (p.preventDefault(), le(J.id))
                  : p.key === "+" || p.key === "="
                    ? Ve(1.15)
                    : p.key === "-"
                      ? Ve(0.8695652173913044)
                      : p.key === "0" && y && (p.preventDefault(), We());
    };
    return (
      window.addEventListener("keydown", r),
      () => window.removeEventListener("keydown", r)
    );
  });
  const Qn = () => {
      var r, p, y;
      document.fullscreenElement
        ? (r = document.exitFullscreen) == null || r.call(document)
        : (y = (p = Wt.current) == null ? void 0 : p.requestFullscreen) ==
            null || y.call(p).catch(() => {});
    },
    [Yn, Zn] = j.useState(!1);
  j.useEffect(() => {
    const r = () => Zn(!!document.fullscreenElement);
    return (
      document.addEventListener("fullscreenchange", r),
      () => document.removeEventListener("fullscreenchange", r)
    );
  }, []);
  const Qe =
      (a.name || "azure-design")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") || "azure-design",
    Xn = () =>
      et(
        new Blob(
          [JSON.stringify({ app: "ai-atlas-playground", v: 1, ...a }, null, 2)],
          { type: "application/json" },
        ),
        `${Qe}.azure-design.json`,
      ),
    rn = j.useRef(null),
    Jn = async (r) => {
      try {
        const p = JSON.parse(await r.text());
        if (!An(p)) throw new Error("bad");
        ut(
          {
            name: p.name || "Imported design",
            nodes: p.nodes,
            edges: p.edges.filter((y) => ne[y.kind]),
            done: p.done || {},
          },
          `Imported “${p.name || r.name}”.`,
        );
      } catch {
        he("That file is not an Azure Design Playground design (.json).");
      }
    },
    an = [
      ["Image (PNG)", () => Ar(a, ge, `${Qe}.png`), !a.nodes.length],
      ["Design file (.json)", Xn],
      [
        "Build guide (.md)",
        () =>
          et(
            new Blob([Rn(a, bt(a))], { type: "text/markdown" }),
            `${Qe}-build-guide.md`,
          ),
        !a.nodes.length,
      ],
      [
        "Azure CLI script (.sh)",
        () => et(new Blob([_n(a, bt(a))], { type: "text/x-sh" }), `${Qe}.sh`),
        !a.nodes.length,
      ],
      null,
      [
        "Import design (.json)…",
        () => {
          var r;
          return (r = rn.current) == null ? void 0 : r.click();
        },
      ],
      ["New blank design", () => ut(Nt(), "Started a new design.")],
    ];
  if (Ut && !qt)
    return n.jsx("div", {
      className: "pg-narrow",
      children: n.jsxs("div", {
        className: "pg-narrow__card",
        children: [
          n.jsx(W, { type: "subscription", size: 48 }),
          n.jsx("h1", { children: "Azure Design Playground" }),
          n.jsx("p", {
            children:
              "The playground is a drag-and-drop design board. It needs a desktop or laptop screen with a mouse or trackpad.",
          }),
          n.jsx("p", {
            className: "pg-muted",
            children:
              "Open aiatlas.codefirsttech.ai/#/playground on a larger screen.",
          }),
          n.jsxs("div", {
            className: "pg-narrow__actions",
            children: [
              n.jsx("a", {
                className: "btn btn--primary",
                href: "#/",
                children: "Back to AI Atlas",
              }),
              n.jsx("button", {
                className: "btn btn--ghost",
                onClick: () => Fn(!0),
                children: "Open anyway",
              }),
            ],
          }),
        ],
      }),
    });
  const er = a.nodes
      .filter((r) => Y(r.type))
      .sort((r, p) => {
        var y, $;
        return (
          (((y = ge.get(r.id)) == null ? void 0 : y.depth) || 0) -
          ((($ = ge.get(p.id)) == null ? void 0 : $.depth) || 0)
        );
      }),
    tr = a.nodes.filter((r) => !Y(r.type)),
    sn = b == null ? void 0 : b.skip,
    Ye = _ && ge.get(_.from),
    { byId: xt } = se(a.nodes);
  return n.jsxs("div", {
    className: `pg ${je ? "pg--mobile" : ""}`,
    ref: Wt,
    "data-dragging": T || b || _ ? "1" : void 0,
    children: [
      n.jsxs("header", {
        className: "pg-top",
        children: [
          n.jsxs("a", {
            className: "pg-back",
            href: "#/",
            title: "Back to AI Atlas",
            children: [
              n.jsx(B, { d: R.back }),
              n.jsx("img", {
                src: "/brand/cft-logo.jpg",
                alt: "",
                width: "26",
                height: "26",
              }),
              n.jsx("span", { children: "AI Atlas" }),
            ],
          }),
          n.jsxs("div", {
            className: "pg-title",
            children: [
              n.jsx("span", {
                className: "pg-title__kicker",
                children: "Azure Design Playground",
              }),
              n.jsx("input", {
                className: "pg-title__name",
                value: a.name || "",
                onChange: (r) =>
                  l({ ...a, name: r.target.value }, { key: "name" }),
                "aria-label": "Design name",
                spellCheck: !1,
              }),
            ],
          }),
          n.jsxs("div", {
            className: "pg-tools",
            children: [
              n.jsx("button", {
                className: "pg-tb",
                onClick: v,
                disabled: !t.past.length,
                title: "Undo (Ctrl+Z)",
                children: n.jsx(B, { d: R.undo }),
              }),
              n.jsx("button", {
                className: "pg-tb",
                onClick: x,
                disabled: !t.future.length,
                title: "Redo (Ctrl+Y)",
                children: n.jsx(B, { d: R.redo }),
              }),
              n.jsx("span", { className: "pg-sep" }),
              n.jsx("button", {
                className: "pg-tb",
                onClick: () => Ve(1 / 1.2),
                title: "Zoom out (−)",
                children: n.jsx(B, { d: R.minus }),
              }),
              n.jsxs("button", {
                className: "pg-tb pg-tb--text",
                onClick: () => We(),
                title: "Fit to screen (Ctrl+0)",
                children: [Math.round(u.k * 100), "%"],
              }),
              n.jsx("button", {
                className: "pg-tb",
                onClick: () => Ve(1.2),
                title: "Zoom in (+)",
                children: n.jsx(B, { d: R.plus }),
              }),
              n.jsx("span", { className: "pg-sep" }),
              n.jsxs("button", {
                className: "pg-tb pg-tb--label",
                onClick: nn,
                disabled: !a.nodes.length,
                title: "Re-arrange everything, grouped by resource type",
                children: [n.jsx(B, { d: R.tidy }), " Tidy up"],
              }),
              n.jsxs("button", {
                className: `pg-tb pg-tb--label ${A.labels ? "is-on" : ""}`,
                onClick: () => k({ ...A, labels: !A.labels }),
                title: "Show connection labels",
                children: [n.jsx(B, { d: R.tag }), " Labels"],
              }),
              n.jsx("button", {
                className: `pg-tb ${A.voice ? "is-on" : ""}`,
                onClick: () => k({ ...A, voice: !A.voice }),
                title: A.voice ? "Spoken warnings on" : "Spoken warnings off",
                children: n.jsx(B, { d: A.voice ? R.speaker : R.mute }),
              }),
            ],
          }),
          n.jsxs("div", {
            className: "pg-actions",
            children: [
              n.jsxs("button", {
                className: "pg-btn",
                onClick: () => re("start"),
                children: [n.jsx(B, { d: R.template }), " Templates"],
              }),
              n.jsx($r, {
                label: n.jsxs(n.Fragment, {
                  children: [n.jsx(B, { d: R.down }), " Export"],
                }),
                items: an,
              }),
              n.jsx("input", {
                ref: rn,
                type: "file",
                accept: ".json,application/json",
                hidden: !0,
                onChange: (r) =>
                  r.target.files[0] &&
                  Jn(r.target.files[0]) &&
                  (r.target.value = ""),
              }),
              n.jsxs("button", {
                className: "pg-btn pg-btn--primary",
                onClick: () => re("guide"),
                disabled: !a.nodes.length,
                children: [n.jsx(B, { d: R.guide }), " Build guide"],
              }),
              n.jsx("button", {
                className: "pg-tb",
                onClick: Qn,
                title: Yn ? "Exit full screen" : "Full screen",
                children: n.jsx(B, { d: R.full }),
              }),
            ],
          }),
        ],
      }),
      n.jsxs("div", {
        className: "pg-main",
        children: [
          n.jsxs("aside", {
            className: `pg-left ${ue === "left" ? "is-open" : ""}`,
            children: [
              je &&
                n.jsx(_t, {
                  title: {
                    props: "Properties",
                    outline: "Outline",
                    checks: "Checks",
                  }[g],
                  onClose: () => te(null),
                }),
              n.jsx("div", {
                className: "pg-tabs",
                role: "tablist",
                children: [
                  ["props", "Properties", R.sliders],
                  ["outline", "Outline", R.tree],
                  ["checks", "Checks", R.check],
                ].map(([r, p, y]) =>
                  n.jsxs(
                    "button",
                    {
                      role: "tab",
                      "aria-selected": g === r,
                      className: `pg-tab ${g === r ? "is-on" : ""}`,
                      onClick: () => h(r),
                      children: [
                        n.jsx(B, { d: y, size: 14 }),
                        " ",
                        p,
                        r === "checks" &&
                          Z.error + Z.warn > 0 &&
                          n.jsx("b", {
                            className: `pg-count ${Z.error ? "is-error" : "is-warn"}`,
                            children: Z.error + Z.warn,
                          }),
                      ],
                    },
                    r,
                  ),
                ),
              }),
              n.jsxs("div", {
                className: "pg-left__body",
                children: [
                  g === "props" &&
                    (J
                      ? n.jsx(
                          Nr,
                          {
                            n: J,
                            design: a,
                            byId: xt,
                            setNode: dt,
                            setCfg: Wn,
                            issues: ve.filter((r) => r.node === J.id),
                            onFix: (r) => l(r.fix(a)),
                            select: (r) => o(r),
                            onDelete: pt,
                            onDup: tn,
                          },
                          J.id,
                        )
                      : ke
                        ? n.jsx(
                            Dr,
                            {
                              e: ke,
                              design: a,
                              byId: xt,
                              setEdge: Kn,
                              onDelete: pt,
                              select: (r) => o(r),
                              issues: ve.filter((r) => r.edge === ke.id),
                              onFix: (r) => l(r.fix(a)),
                            },
                            ke.id,
                          )
                        : n.jsx(Pr, {
                            design: a,
                            counts: Z,
                            openStart: () => re("start"),
                          })),
                  g === "outline" &&
                    n.jsx(Ir, {
                      design: a,
                      sel: w,
                      onPick: (r) => (o({ kind: "node", id: r }), Ke(r)),
                    }),
                  g === "checks" &&
                    n.jsx(Gr, {
                      issues: ve,
                      byId: xt,
                      onPick: (r) => {
                        r.node
                          ? (o({ kind: "node", id: r.node }), Ke(r.node))
                          : r.edge && o({ kind: "edge", id: r.edge });
                      },
                      onFix: (r) => {
                        (l(r.fix(a)),
                          he(`Fixed: ${r.title}.`, "ok", {
                            label: "Undo",
                            fn: v,
                          }));
                      },
                      onFixAll: () => {
                        let r = a,
                          p = 0;
                        for (const y of ve)
                          y.fix && y.sev !== "tip" && ((r = y.fix(r)), p++);
                        (l(r),
                          he(`Applied ${p} fix${p > 1 ? "es" : ""}.`, "ok", {
                            label: "Undo",
                            fn: v,
                          }));
                      },
                    }),
                ],
              }),
            ],
          }),
          n.jsxs("section", {
            className: `pg-board ${M && !M.id && !M.ok ? "is-bad" : ""} ${M && !M.id && M.ok ? "is-ok" : ""}`,
            ref: $e,
            onPointerDownCapture: (r) =>
              r.pointerType === "touch" &&
              ze.current.set(r.pointerId, { x: r.clientX, y: r.clientY }),
            onPointerDown: (r) => {
              (r.target === $e.current ||
                r.target.classList.contains("pg-world") ||
                r.target.classList.contains("pg-grid")) &&
                en(r, null);
            },
            style: {
              "--k": u.k,
              backgroundPosition: `${u.x}px ${u.y}px`,
              backgroundSize: `${22 * u.k}px ${22 * u.k}px`,
            },
            children: [
              n.jsxs("div", {
                className: "pg-world",
                style: {
                  transform: `translate(${u.x}px, ${u.y}px) scale(${u.k})`,
                },
                children: [
                  er.map((r) => {
                    const p = ge.get(r.id);
                    if (!p) return null;
                    const y = kt.get(r.id),
                      $ =
                        (w == null ? void 0 : w.kind) === "node" &&
                        w.id === r.id;
                    return n.jsxs(
                      "div",
                      {
                        className: `pg-box pg-box--${r.type} ${D(r.type).cat === "core" || ["vnet", "subnet"].includes(r.type) ? "" : "pg-box--svc"} ${$ ? "is-sel" : ""} ${(M == null ? void 0 : M.id) === r.id ? (M.ok ? "is-drop-ok" : "is-drop-bad") : ""} ${(_ == null ? void 0 : _.to) === r.id ? (_.ok ? "is-drop-ok" : "is-drop-bad") : ""} ${sn === r.id ? "is-dragging" : ""}`,
                        style: {
                          left: p.x,
                          top: p.y,
                          width: p.w,
                          height: p.h,
                          "--c": Te[D(r.type).cat].color,
                        },
                        onPointerDown: (C) => {
                          C.target.closest(".pg-box__head, .pg-handle") ||
                            (C.stopPropagation(), en(C, r.id));
                        },
                        children: [
                          n.jsxs("div", {
                            className: "pg-box__head",
                            onPointerDown: (C) =>
                              !C.target.closest(".pg-handle") && Zt(C, r),
                            onDoubleClick: () => le(r.id),
                            children: [
                              n.jsx(W, { type: r.type, size: 28 }),
                              n.jsxs("span", {
                                className: "pg-box__text",
                                children: [
                                  n.jsx("small", { children: D(r.type).name }),
                                  me === r.id
                                    ? n.jsx(Mn, {
                                        n: r,
                                        onDone: (C) => (
                                          C != null &&
                                            C !== r.name &&
                                            dt(r.id, { name: C }),
                                          le(null)
                                        ),
                                      })
                                    : n.jsx("b", {
                                        title: r.name,
                                        children: r.name,
                                      }),
                                ],
                              }),
                              ft(r) &&
                                n.jsx("span", {
                                  className: "pg-badge",
                                  children: ft(r),
                                }),
                              y &&
                                y !== "tip" &&
                                n.jsx("i", {
                                  className: `pg-dot pg-dot--${y}`,
                                  title:
                                    y === "error"
                                      ? "Has an error: see Checks"
                                      : "Has a warning: see Checks",
                                }),
                              n.jsx("span", {
                                className: "pg-handle",
                                onPointerDown: (C) => Jt(C, r),
                                title: "Drag to connect",
                              }),
                            ],
                          }),
                          !a.nodes.some((C) => C.parent === r.id) &&
                            n.jsx("div", {
                              className: "pg-box__empty",
                              children: Mr(r.type),
                            }),
                        ],
                      },
                      r.id,
                    );
                  }),
                  n.jsxs("svg", {
                    className: "pg-edges",
                    width: "1",
                    height: "1",
                    "aria-hidden": "true",
                    children: [
                      n.jsx("defs", {
                        children: Object.entries(ne).map(([r, p]) =>
                          n.jsx(
                            "marker",
                            {
                              id: `pg-a-${r}`,
                              viewBox: "0 0 10 10",
                              refX: "9",
                              refY: "5",
                              markerWidth: "7",
                              markerHeight: "7",
                              orient: "auto-start-reverse",
                              children: n.jsx("path", {
                                d: "M0 0L10 5L0 10z",
                                fill: p.color,
                              }),
                            },
                            r,
                          ),
                        ),
                      }),
                      a.edges.map((r) => {
                        const p = ge.get(r.from),
                          y = ge.get(r.to);
                        if (!p || !y) return null;
                        const $ = Rt(p, y),
                          C = ne[r.kind] || ne.traffic,
                          G =
                            (w == null ? void 0 : w.kind) === "edge" &&
                            w.id === r.id,
                          F =
                            G ||
                            Ht === r.id ||
                            ((w == null ? void 0 : w.kind) === "node" &&
                              (w.id === r.from || w.id === r.to));
                        return n.jsxs(
                          "g",
                          {
                            className: `pg-edge pg-edge--${r.kind} ${G ? "is-sel" : ""} ${F ? "is-hot" : ""}`,
                            style: { "--ec": C.color },
                            children: [
                              n.jsx("path", {
                                className: "pg-edge__line",
                                d: $.d,
                                strokeDasharray: C.dash || void 0,
                                markerEnd: `url(#pg-a-${r.kind})`,
                                markerStart:
                                  r.kind === "peering"
                                    ? `url(#pg-a-${r.kind})`
                                    : void 0,
                              }),
                              r.kind === "traffic" &&
                                n.jsx("path", {
                                  className: "pg-edge__flow",
                                  d: $.d,
                                }),
                              n.jsx("path", {
                                className: "pg-edge__hit",
                                d: $.d,
                                onPointerDown: (E) => {
                                  (E.stopPropagation(),
                                    o({ kind: "edge", id: r.id }),
                                    h("props"));
                                },
                                onPointerEnter: () => st(r.id),
                                onPointerLeave: () => st(null),
                              }),
                            ],
                          },
                          r.id,
                        );
                      }),
                      _ &&
                        Ye &&
                        n.jsx("path", {
                          className: `pg-edge-temp ${_.to ? (_.ok ? "is-ok" : "is-bad") : ""}`,
                          d: `M${Ye.x + Ye.w},${Ye.y + Math.min(Ye.h, 60) / 2} L${_.wp.x},${_.wp.y}`,
                        }),
                    ],
                  }),
                  tr.map((r) => {
                    const p = ge.get(r.id);
                    if (!p) return null;
                    const y = kt.get(r.id),
                      $ =
                        (w == null ? void 0 : w.kind) === "node" &&
                        w.id === r.id;
                    return n.jsxs(
                      "div",
                      {
                        className: `pg-card ${$ ? "is-sel" : ""} ${sn === r.id ? "is-dragging" : ""} ${(_ == null ? void 0 : _.to) === r.id ? (_.ok ? "is-drop-ok" : "is-drop-bad") : ""} ${D(r.type).external ? "pg-card--ext" : ""}`,
                        style: {
                          left: p.x,
                          top: p.y,
                          width: p.w,
                          height: p.h,
                          "--c": Te[D(r.type).cat].color,
                        },
                        onPointerDown: (C) =>
                          !C.target.closest(".pg-handle") && Zt(C, r),
                        onDoubleClick: () => le(r.id),
                        children: [
                          n.jsx(W, { type: r.type, size: 38 }),
                          n.jsxs("span", {
                            className: "pg-card__text",
                            children: [
                              me === r.id
                                ? n.jsx(Mn, {
                                    n: r,
                                    onDone: (C) => (
                                      C != null &&
                                        C !== r.name &&
                                        dt(r.id, { name: C }),
                                      le(null)
                                    ),
                                  })
                                : n.jsx("b", {
                                    title: r.name,
                                    children: r.name,
                                  }),
                              n.jsx("small", { title: Gt(r), children: Gt(r) }),
                            ],
                          }),
                          r.cfg.identity &&
                            n.jsx("i", {
                              className: "pg-mi",
                              title: "Managed identity on",
                            }),
                          y &&
                            y !== "tip" &&
                            n.jsx("i", {
                              className: `pg-dot pg-dot--${y}`,
                              title:
                                y === "error"
                                  ? "Has an error: see Checks"
                                  : "Has a warning: see Checks",
                            }),
                          n.jsx("span", {
                            className: "pg-handle",
                            onPointerDown: (C) => Jt(C, r),
                            title: "Drag to connect",
                          }),
                        ],
                      },
                      r.id,
                    );
                  }),
                  a.edges.map((r) => {
                    const p = ge.get(r.from),
                      y = ge.get(r.to);
                    if (!p || !y) return null;
                    const $ =
                        (w == null ? void 0 : w.kind) === "edge" &&
                        w.id === r.id,
                      C = En(r),
                      G =
                        $ ||
                        Ht === r.id ||
                        ((w == null ? void 0 : w.kind) === "node" &&
                          (w.id === r.from || w.id === r.to)),
                      F =
                        r.kind === "rbac" ||
                        r.kind === "traffic" ||
                        r.kind === "peering";
                    if (!C || !(G || (A.labels && F))) return null;
                    const E = Rt(p, y),
                      U = ne[r.kind] || ne.traffic;
                    return n.jsx(
                      "button",
                      {
                        className: `pg-elabel ${$ ? "is-sel" : ""} ${kt.get(r.id) === "error" ? "is-error" : ""}`,
                        style: { left: E.mid.x, top: E.mid.y, "--ec": U.color },
                        onPointerDown: (H) => {
                          (H.stopPropagation(),
                            o({ kind: "edge", id: r.id }),
                            h("props"));
                        },
                        onPointerEnter: () => st(r.id),
                        onPointerLeave: () => st(null),
                        children: C,
                      },
                      r.id,
                    );
                  }),
                ],
              }),
              !a.nodes.length &&
                n.jsxs("div", {
                  className: "pg-empty",
                  children: [
                    n.jsxs("div", {
                      className: "pg-empty__art",
                      "aria-hidden": "true",
                      children: [
                        n.jsx(W, { type: "tenant", size: 44 }),
                        n.jsx("span", { className: "pg-empty__arrow" }),
                        n.jsx(W, { type: "subscription", size: 44 }),
                        n.jsx("span", { className: "pg-empty__arrow" }),
                        n.jsx(W, { type: "resourceGroup", size: 44 }),
                        n.jsx("span", { className: "pg-empty__arrow" }),
                        n.jsx(W, { type: "webApp", size: 44 }),
                      ],
                    }),
                    n.jsx("h2", { children: "Design your Azure environment" }),
                    n.jsxs("p", {
                      children: [
                        "Drag a ",
                        n.jsx("b", { children: "Tenant" }),
                        " from the right onto this board to begin, then build inside it: subscription → resource group → resources. Or start from a template.",
                      ],
                    }),
                    n.jsxs("div", {
                      className: "pg-empty__actions",
                      children: [
                        n.jsxs("button", {
                          className: "pg-btn pg-btn--primary",
                          onClick: () => Xt("tenant"),
                          children: [n.jsx(B, { d: R.plus }), " Add a tenant"],
                        }),
                        n.jsxs("button", {
                          className: "pg-btn",
                          onClick: () => re("start"),
                          children: [
                            n.jsx(B, { d: R.template }),
                            " Start from a template",
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              A.coach &&
                a.nodes.length > 0 &&
                n.jsxs("div", {
                  className: "pg-coach",
                  role: "status",
                  children: [
                    n.jsxs("span", {
                      className: "pg-coach__step",
                      children: ["Step ", it.step, "/", fr],
                    }),
                    n.jsx("span", {
                      className: "pg-coach__text",
                      children: it.text,
                    }),
                    it.type &&
                      n.jsx("button", {
                        className: "pg-coach__show",
                        onClick: () => {
                          (Ft(it.type),
                            je && te("palette"),
                            setTimeout(() => Ft(null), 2400));
                        },
                        children: "Show me",
                      }),
                    n.jsx("button", {
                      className: "pg-coach__x",
                      onClick: () => k({ ...A, coach: !1 }),
                      "aria-label": "Hide tips",
                      children: n.jsx(B, { d: R.x, size: 13 }),
                    }),
                  ],
                }),
              n.jsxs("div", {
                className: "pg-status",
                children: [
                  n.jsxs("span", {
                    children: [
                      a.nodes.filter((r) => !Y(r.type)).length,
                      " resources · ",
                      a.nodes.filter((r) => Y(r.type)).length,
                      " containers · ",
                      a.edges.length,
                      " connections",
                    ],
                  }),
                  n.jsxs("button", {
                    className: "pg-status__checks",
                    onClick: () => h("checks"),
                    children: [
                      Z.error
                        ? n.jsxs("b", {
                            className: "is-error",
                            children: [
                              Z.error,
                              " error",
                              Z.error > 1 ? "s" : "",
                            ],
                          })
                        : null,
                      Z.warn
                        ? n.jsxs("b", {
                            className: "is-warn",
                            children: [
                              Z.warn,
                              " warning",
                              Z.warn > 1 ? "s" : "",
                            ],
                          })
                        : null,
                      !Z.error && !Z.warn && a.nodes.length
                        ? n.jsx("b", {
                            className: "is-ok",
                            children: "No problems",
                          })
                        : null,
                    ],
                  }),
                  !A.coach &&
                    n.jsx("button", {
                      className: "pg-status__tips",
                      onClick: () => k({ ...A, coach: !0 }),
                      children: "Show tips",
                    }),
                  n.jsx("span", {
                    className: "pg-status__keys",
                    children:
                      "Drag a box's ● handle to connect · scroll to pan · Ctrl+scroll to zoom · Del deletes · Ctrl+Z undo",
                  }),
                ],
              }),
            ],
          }),
          n.jsx(Sr, {
            onDown: Un,
            pulse: Hn,
            mobile: je,
            open: ue === "palette",
            onClose: () => te(null),
          }),
        ],
      }),
      je &&
        n.jsxs(n.Fragment, {
          children: [
            ue &&
              n.jsx("div", {
                className: "pg-scrim",
                onPointerDown: () => te(null),
              }),
            ue === "more" &&
              n.jsxs("div", {
                className: "pg-more is-open",
                role: "dialog",
                "aria-label": "More",
                children: [
                  n.jsx(_t, { title: "More", onClose: () => te(null) }),
                  n.jsxs("div", {
                    className: "pg-more__body",
                    children: [
                      n.jsxs("button", {
                        className: "pg-more__item pg-more__item--primary",
                        disabled: !a.nodes.length,
                        onClick: () => (te(null), re("guide")),
                        children: [n.jsx(B, { d: R.guide }), " Build guide"],
                      }),
                      n.jsxs("button", {
                        className: "pg-more__item",
                        onClick: () => (te(null), re("start")),
                        children: [n.jsx(B, { d: R.template }), " Templates"],
                      }),
                      n.jsxs("button", {
                        className: "pg-more__item",
                        disabled: !a.nodes.length,
                        onClick: () => (te(null), nn()),
                        children: [n.jsx(B, { d: R.tidy }), " Tidy up"],
                      }),
                      n.jsxs("button", {
                        className: `pg-more__item ${A.labels ? "is-on" : ""}`,
                        onClick: () => k({ ...A, labels: !A.labels }),
                        children: [
                          n.jsx(B, { d: R.tag }),
                          " Connection labels: ",
                          A.labels ? "on" : "off",
                        ],
                      }),
                      n.jsxs("button", {
                        className: `pg-more__item ${A.voice ? "is-on" : ""}`,
                        onClick: () => k({ ...A, voice: !A.voice }),
                        children: [
                          n.jsx(B, { d: A.voice ? R.speaker : R.mute }),
                          " Spoken warnings: ",
                          A.voice ? "on" : "off",
                        ],
                      }),
                      n.jsxs("button", {
                        className: "pg-more__item",
                        onClick: () => k({ ...A, coach: !A.coach }),
                        children: [
                          n.jsx(B, { d: R.info }),
                          " Tips: ",
                          A.coach ? "on" : "off",
                        ],
                      }),
                      n.jsx("div", {
                        className: "pg-more__label",
                        children: "Export and import",
                      }),
                      an
                        .filter(Boolean)
                        .map(([r, p, y]) =>
                          n.jsxs(
                            "button",
                            {
                              className: "pg-more__item",
                              disabled: y,
                              onClick: () => (te(null), p()),
                              children: [n.jsx(B, { d: R.down }), " ", r],
                            },
                            r,
                          ),
                        ),
                    ],
                  }),
                ],
              }),
            !ue &&
              (J || ke) &&
              n.jsxs("div", {
                className: "pg-selbar",
                children: [
                  J
                    ? n.jsx(W, { type: J.type, size: 26 })
                    : n.jsx("span", {
                        className: "pg-selbar__edge",
                        style: { "--ec": ne[ke.kind].color },
                      }),
                  n.jsx("span", {
                    className: "pg-selbar__name",
                    children: J ? J.name : ne[ke.kind].name,
                  }),
                  n.jsxs("button", {
                    onClick: () => ot("props"),
                    children: [n.jsx(B, { d: R.sliders, size: 15 }), " Edit"],
                  }),
                  n.jsx("button", {
                    onClick: pt,
                    "aria-label": "Delete",
                    children: n.jsx(B, { d: R.trash, size: 15 }),
                  }),
                ],
              }),
            n.jsx("nav", {
              className: "pg-bnav",
              "aria-label": "Playground menu",
              children: [
                [
                  "palette",
                  "Resources",
                  R.plus,
                  () => te(ue === "palette" ? null : "palette"),
                ],
                [
                  "props",
                  "Properties",
                  R.sliders,
                  () =>
                    ue === "left" && g === "props" ? te(null) : ot("props"),
                ],
                [
                  "outline",
                  "Outline",
                  R.tree,
                  () =>
                    ue === "left" && g === "outline" ? te(null) : ot("outline"),
                ],
                [
                  "checks",
                  "Checks",
                  R.check,
                  () =>
                    ue === "left" && g === "checks" ? te(null) : ot("checks"),
                ],
                [
                  "more",
                  "More",
                  "M5 12h.1 M12 12h.1 M19 12h.1",
                  () => te(ue === "more" ? null : "more"),
                ],
              ].map(([r, p, y, $]) => {
                const C =
                  r === "palette" || r === "more"
                    ? ue === r
                    : ue === "left" && g === r;
                return n.jsxs(
                  "button",
                  {
                    className: `pg-bnav__item ${C ? "is-on" : ""}`,
                    onClick: $,
                    "aria-pressed": C,
                    children: [
                      n.jsxs("span", {
                        className: "pg-bnav__icon",
                        children: [
                          n.jsx(B, { d: y, size: 20 }),
                          r === "checks" &&
                            Z.error + Z.warn > 0 &&
                            n.jsx("b", {
                              className: `pg-count ${Z.error ? "is-error" : "is-warn"}`,
                              children: Z.error + Z.warn,
                            }),
                          r === "props" &&
                            (J || ke) &&
                            n.jsx("i", { className: "pg-bnav__dot" }),
                        ],
                      }),
                      p,
                    ],
                  },
                  r,
                );
              }),
            }),
          ],
        }),
      T &&
        n.jsxs("div", {
          className: `pg-ghost ${M ? (M.ok ? "is-ok" : "is-bad") : ""}`,
          style: { left: T.sx, top: T.sy },
          children: [
            n.jsx(W, { type: T.type, size: 30 }),
            n.jsx("b", { children: D(T.type).name }),
          ],
        }),
      M &&
        (T || b) &&
        n.jsxs("div", {
          className: `pg-droptag ${M.ok ? "is-ok" : "is-bad"}`,
          style: { left: M.sx + 18, top: M.sy + (T ? 34 : 18) },
          children: [M.ok ? "✓ " : "✕ ", M.label],
        }),
      (_ == null ? void 0 : _.text) &&
        _.sx != null &&
        n.jsxs("div", {
          className: `pg-droptag ${_.ok ? "is-ok" : "is-bad"}`,
          style: { left: _.sx + 18, top: _.sy + 18 },
          children: [_.ok ? "✓ " : "✕ ", _.text],
        }),
      K &&
        n.jsxs(
          "div",
          {
            className: `pg-toast pg-toast--${K.tone}`,
            role: K.tone === "error" ? "alert" : "status",
            children: [
              n.jsx("span", {
                className: "pg-toast__icon",
                children:
                  K.tone === "error" ? "!" : K.tone === "ok" ? "✓" : "i",
              }),
              n.jsxs("span", {
                className: "pg-toast__msg",
                children: [
                  K.tone === "error" &&
                    n.jsx("b", { children: "Not allowed. " }),
                  K.msg,
                ],
              }),
              K.action &&
                n.jsx("button", {
                  className: "pg-toast__act",
                  onClick: () => {
                    (K.action.fn(), xe(null));
                  },
                  children: K.action.label,
                }),
              n.jsx("button", {
                className: "pg-toast__x",
                onClick: () => xe(null),
                "aria-label": "Dismiss",
                children: n.jsx(B, { d: R.x, size: 13 }),
              }),
            ],
          },
          K.id,
        ),
      Me === "start" &&
        n.jsx(Lr, {
          hasDesign: a.nodes.length > 0,
          onClose: () => re(null),
          onBlank: () => {
            a.nodes.length ? ut(Nt(), "Started a new design.") : re(null);
          },
          onTemplate: (r) =>
            ut({ ...r.make(), done: {} }, `Loaded the “${r.name}” template.`),
        }),
      Me === "guide" &&
        n.jsx(Tr, {
          design: a,
          onClose: () => re(null),
          onToggle: (r) => {
            var p;
            return m({
              ...a,
              done: { ...(a.done || {}), [r]: !((p = a.done) != null && p[r]) },
            });
          },
          onPick: (r) => {
            (re(null), o({ kind: "node", id: r }), h("props"), Ke(r));
          },
          fileName: Qe,
        }),
    ],
  });
}
function _t({ title: e, onClose: t }) {
  return n.jsxs("div", {
    className: "pg-sheet__head",
    children: [
      n.jsx("span", { className: "pg-sheet__grip", "aria-hidden": "true" }),
      n.jsx("b", { children: e }),
      n.jsx("button", {
        className: "pg-tb",
        onClick: t,
        "aria-label": "Close",
        children: n.jsx(B, { d: R.x }),
      }),
    ],
  });
}
function Mr(e) {
  return (
    {
      tenant: "Drop a Subscription here, plus users and groups",
      mgmtGroup: "Drop subscriptions here",
      subscription: "Drop a Resource group here",
      resourceGroup: "Drop resources here",
      vnet: "Drop a Subnet here",
      subnet: "Drop VMs, private endpoints, gateways…",
      appServicePlan: "Drop a Web app or Function app here",
      sqlServer: "Drop a SQL database here",
      storageAccount: "Drop blob containers, file shares…",
      containerEnv: "Drop a Container app here",
    }[e] || "Drop items here"
  );
}
function Mn({ n: e, onDone: t }) {
  const [s, a] = j.useState(e.name);
  return n.jsx("input", {
    className: "pg-rename",
    autoFocus: !0,
    value: s,
    onChange: (c) => a(c.target.value),
    onFocus: (c) => c.target.select(),
    onPointerDown: (c) => c.stopPropagation(),
    onBlur: () => t(s.trim() || e.name),
    onKeyDown: (c) => {
      (c.key === "Enter" && t(s.trim() || e.name),
        c.key === "Escape" && t(null),
        c.stopPropagation());
    },
    spellCheck: !1,
  });
}
function $r({ label: e, items: t }) {
  const [s, a] = j.useState(!1),
    c = j.useRef(null);
  return (
    j.useEffect(() => {
      if (!s) return;
      const l = (m) => {
        var v;
        return !((v = c.current) != null && v.contains(m.target)) && a(!1);
      };
      return (
        document.addEventListener("pointerdown", l),
        () => document.removeEventListener("pointerdown", l)
      );
    }, [s]),
    n.jsxs("div", {
      className: "pg-menu",
      ref: c,
      children: [
        n.jsx("button", {
          className: `pg-btn ${s ? "is-on" : ""}`,
          onClick: () => a(!s),
          "aria-expanded": s,
          children: e,
        }),
        s &&
          n.jsx("div", {
            className: "pg-menu__list",
            role: "menu",
            children: t.map((l, m) =>
              l
                ? n.jsx(
                    "button",
                    {
                      role: "menuitem",
                      disabled: l[2],
                      onClick: () => {
                        (a(!1), l[1]());
                      },
                      children: l[0],
                    },
                    m,
                  )
                : n.jsx("hr", {}, m),
            ),
          }),
      ],
    })
  );
}
function Sr({ onDown: e, pulse: t, mobile: s, open: a, onClose: c }) {
  const [l, m] = j.useState(""),
    [v, x] = j.useState(() => new Set()),
    [A, k] = j.useState(null),
    u = j.useRef(null),
    i = l.trim().toLowerCase().split(/\s+/).filter(Boolean),
    d = (w) =>
      !i.length ||
      i.every((o) =>
        (w.name + " " + (w.aka || "") + " " + w.desc + " " + Te[w.cat].name)
          .toLowerCase()
          .includes(o),
      );
  return (
    j.useEffect(() => {
      t &&
        (m(""),
        x(new Set()),
        setTimeout(() => {
          var w, o;
          return (o =
            (w = u.current) == null
              ? void 0
              : w.querySelector(`[data-type="${t}"]`)) == null
            ? void 0
            : o.scrollIntoView({ block: "center", behavior: "smooth" });
        }, 30));
    }, [t]),
    n.jsxs("aside", {
      className: `pg-right ${a ? "is-open" : ""}`,
      children: [
        s && n.jsx(_t, { title: "Azure resources", onClose: c }),
        n.jsxs("div", {
          className: "pg-right__head",
          children: [
            n.jsx("b", { children: "Azure resources" }),
            n.jsx("span", {
              className: "pg-muted",
              children:
                "Drag onto the board, or click to add to the selected box",
            }),
            n.jsxs("label", {
              className: "pg-search",
              children: [
                n.jsx(B, { d: R.search, size: 15 }),
                n.jsx("input", {
                  value: l,
                  onChange: (w) => m(w.target.value),
                  placeholder: "Search: vm, sql, private endpoint…",
                  spellCheck: !1,
                }),
                l &&
                  n.jsx("button", {
                    onClick: () => m(""),
                    "aria-label": "Clear search",
                    children: n.jsx(B, { d: R.x, size: 12 }),
                  }),
              ],
            }),
          ],
        }),
        n.jsxs("div", {
          className: "pg-right__list",
          ref: u,
          children: [
            Vt.map((w) => {
              const o = It.filter((h) => h.cat === w.id && d(h));
              if (!o.length) return null;
              const g = v.has(w.id) && !i.length;
              return n.jsxs(
                "section",
                {
                  className: "pg-cat",
                  style: { "--c": w.color },
                  children: [
                    n.jsxs("button", {
                      className: "pg-cat__head",
                      onClick: () => {
                        const h = new Set(v);
                        (h.has(w.id) ? h.delete(w.id) : h.add(w.id), x(h));
                      },
                      "aria-expanded": !g,
                      children: [
                        n.jsx("i", {}),
                        w.name,
                        n.jsx("small", { children: o.length }),
                        n.jsx("span", {
                          className: `pg-cat__chev ${g ? "" : "is-open"}`,
                          children: "›",
                        }),
                      ],
                    }),
                    !g &&
                      n.jsx("div", {
                        className: "pg-cat__items",
                        children: o.map((h) =>
                          n.jsxs(
                            "button",
                            {
                              "data-type": h.id,
                              className: `pg-item ${t === h.id ? "is-pulse" : ""} ${h.kind === "container" ? "pg-item--box" : ""}`,
                              onPointerDown: (b) => e(b, h.id),
                              onPointerEnter: (b) =>
                                k({
                                  t: h,
                                  y: b.currentTarget.getBoundingClientRect()
                                    .top,
                                }),
                              onPointerLeave: () => k(null),
                              onKeyDown: (b) =>
                                b.key === "Enter" &&
                                e(
                                  {
                                    button: 0,
                                    clientX: 0,
                                    clientY: 0,
                                    preventDefault() {},
                                  },
                                  h.id,
                                ),
                              children: [
                                n.jsx(W, { type: h.id, size: 28 }),
                                n.jsx("span", { children: h.name }),
                              ],
                            },
                            h.id,
                          ),
                        ),
                      }),
                  ],
                },
                w.id,
              );
            }),
            !It.some(d) &&
              n.jsxs("p", {
                className: "pg-muted pg-pad",
                children: ["Nothing matches “", l, "”."],
              }),
          ],
        }),
        A &&
          !s &&
          n.jsxs("div", {
            className: "pg-peek",
            style: { top: Math.min(A.y - 10, window.innerHeight - 220) },
            children: [
              n.jsxs("div", {
                className: "pg-peek__head",
                children: [
                  n.jsx(W, { type: A.t.id, size: 34 }),
                  n.jsxs("div", {
                    children: [
                      n.jsx("b", { children: A.t.name }),
                      n.jsx("small", { children: Te[A.t.cat].name }),
                    ],
                  }),
                ],
              }),
              n.jsx("p", { children: A.t.desc }),
              n.jsxs("p", {
                className: "pg-peek__where",
                children: [n.jsx(B, { d: R.info, size: 13 }), " ", A.t.hint],
              }),
            ],
          }),
      ],
    })
  );
}
function zr({ f: e, value: t, onChange: s, disabled: a }) {
  return e.type === "toggle"
    ? n.jsxs("label", {
        className: "pg-f pg-f--toggle",
        title: e.help,
        children: [
          n.jsx("span", { children: e.label }),
          n.jsx("button", {
            type: "button",
            role: "switch",
            "aria-checked": !!t,
            className: `pg-switch ${t ? "is-on" : ""}`,
            onClick: () => s(!t),
            disabled: a,
            children: n.jsx("i", {}),
          }),
          e.help && n.jsx("small", { children: e.help }),
        ],
      })
    : n.jsxs("label", {
        className: "pg-f",
        children: [
          n.jsx("span", { children: e.label }),
          e.type === "select"
            ? n.jsx("select", {
                value: t ?? "",
                onChange: (c) => s(c.target.value),
                children: e.options.map(([c, l]) =>
                  n.jsx("option", { value: c, children: l }, c),
                ),
              })
            : n.jsx("input", {
                type: e.type === "number" ? "number" : "text",
                value: t ?? "",
                min: e.min,
                max: e.max,
                onChange: (c) =>
                  s(
                    e.type === "number"
                      ? c.target.value === ""
                        ? ""
                        : Number(c.target.value)
                      : c.target.value,
                  ),
                spellCheck: !1,
              }),
          e.help && n.jsx("small", { children: e.help }),
        ],
      });
}
function Vn({ issues: e, onFix: t }) {
  return e.length
    ? n.jsx("div", {
        className: "pg-issues",
        children: e.map((s) =>
          n.jsxs(
            "div",
            {
              className: `pg-issue pg-issue--${s.sev}`,
              children: [
                n.jsx("b", { children: s.title }),
                n.jsx("span", { children: s.msg }),
                s.fix &&
                  n.jsx("button", {
                    className: "pg-link",
                    onClick: () => t(s),
                    children: "Fix it",
                  }),
              ],
            },
            s.id,
          ),
        ),
      })
    : null;
}
function Cr({ n: e, byId: t, select: s }) {
  const a = nt(e.id, t).reverse();
  return a.length
    ? n.jsx("nav", {
        className: "pg-crumbs",
        "aria-label": "Location",
        children: a.map((c) =>
          n.jsxs(
            "button",
            {
              onClick: () => s({ kind: "node", id: c.id }),
              title: D(c.type).name,
              children: [n.jsx(W, { type: c.type, size: 16 }), c.name],
            },
            c.id,
          ),
        ),
      })
    : null;
}
function Nr({
  n: e,
  design: t,
  byId: s,
  setNode: a,
  setCfg: c,
  issues: l,
  onFix: m,
  select: v,
  onDelete: x,
  onDup: A,
}) {
  const k = D(e.type),
    u = Te[k.cat],
    i = Gn(e),
    d = t.edges.filter((b) => b.from === e.id || b.to === e.id),
    w =
      k.fields.some((b) => b.k === "region") && !e.cfg.region
        ? tt(jr(e, s))
        : null,
    [o, g] = j.useState(!1),
    h = j.useMemo(
      () =>
        bt({ ...t })
          .flatMap((b) => b.steps)
          .find((b) => b.node === e.id),
      [t, e.id],
    );
  return n.jsxs("div", {
    className: "pg-insp",
    children: [
      n.jsxs("div", {
        className: "pg-insp__head",
        style: { "--c": u.color },
        children: [
          n.jsx(W, { type: e.type, size: 44 }),
          n.jsxs("div", {
            children: [
              n.jsx("small", { children: u.name }),
              n.jsx("b", { children: k.name }),
              k.arm &&
                k.arm.startsWith("Microsoft.") &&
                n.jsx("code", { children: k.arm }),
            ],
          }),
        ],
      }),
      n.jsx(Cr, { n: e, byId: s, select: v }),
      n.jsx("p", { className: "pg-insp__desc", children: k.desc }),
      n.jsxs("div", {
        className: "pg-sec",
        children: [
          n.jsxs("label", {
            className: "pg-f",
            children: [
              n.jsx("span", { children: "Name" }),
              n.jsx("input", {
                value: e.name,
                onChange: (b) =>
                  a(e.id, { name: b.target.value }, "name:" + e.id),
                spellCheck: !1,
                className: i ? "is-bad" : "",
              }),
              i
                ? n.jsx("small", { className: "pg-bad", children: i })
                : k.abbr
                  ? n.jsxs("small", {
                      children: [
                        "Naming tip: start with “",
                        k.abbr,
                        "-”, then workload and environment (e.g. ",
                        k.defName,
                        ").",
                      ],
                    })
                  : null,
            ],
          }),
          k.fields.map((b) =>
            n.jsx(
              zr,
              { f: b, value: e.cfg[b.k], onChange: (P) => c(e.id, b.k, P) },
              b.k,
            ),
          ),
          w &&
            n.jsxs("p", {
              className: "pg-muted pg-small",
              children: ["Region: ", w, " (from the resource group)."],
            }),
        ],
      }),
      n.jsx(Vn, { issues: l, onFix: m }),
      n.jsxs("div", {
        className: "pg-sec",
        children: [
          n.jsx("div", { className: "pg-sec__title", children: "Connections" }),
          d.length
            ? n.jsx("ul", {
                className: "pg-conns",
                children: d.map((b) => {
                  const P = s.get(b.from === e.id ? b.to : b.from),
                    M = ne[b.kind];
                  return n.jsx(
                    "li",
                    {
                      children: n.jsxs("button", {
                        onClick: () => v({ kind: "edge", id: b.id }),
                        style: { "--ec": M.color },
                        children: [
                          n.jsx("i", {}),
                          n.jsxs("span", {
                            children: [
                              b.from === e.id ? "→" : "←",
                              " ",
                              P == null ? void 0 : P.name,
                            ],
                          }),
                          n.jsx("small", {
                            children: b.kind === "rbac" ? b.role : M.short,
                          }),
                        ],
                      }),
                    },
                    b.id,
                  );
                }),
              })
            : n.jsx("p", {
                className: "pg-muted pg-small",
                children:
                  "None yet. Hover this box on the board and drag its round handle onto another box.",
              }),
        ],
      }),
      n.jsxs("div", {
        className: "pg-sec",
        children: [
          n.jsx("div", {
            className: "pg-sec__title",
            children: "Build it in Azure",
          }),
          n.jsx("p", {
            className: "pg-small",
            children:
              k.portal || `Azure portal → search “${k.name}” → + Create`,
          }),
          (h == null ? void 0 : h.cli) &&
            n.jsxs(n.Fragment, {
              children: [
                n.jsxs("button", {
                  className: "pg-link",
                  onClick: () => g(!o),
                  children: [o ? "Hide" : "Show", " Azure CLI"],
                }),
                o && n.jsx(On, { text: h.cli }),
              ],
            }),
          n.jsx("a", {
            className: "pg-link",
            href: `https://learn.microsoft.com/search/?terms=${encodeURIComponent(k.name.replace(/\(.*\)/, "") + " Azure")}`,
            target: "_blank",
            rel: "noopener",
            children: "Learn more on Microsoft Learn ↗",
          }),
        ],
      }),
      n.jsxs("div", {
        className: "pg-insp__actions",
        children: [
          n.jsxs("button", {
            className: "pg-btn",
            onClick: A,
            title: "Duplicate (Ctrl+D)",
            children: [n.jsx(B, { d: R.copy }), " Duplicate"],
          }),
          n.jsxs("button", {
            className: "pg-btn pg-btn--danger",
            onClick: x,
            title: "Delete (Del)",
            children: [n.jsx(B, { d: R.trash }), " Delete"],
          }),
        ],
      }),
    ],
  });
}
const jr = (e, t) => {
  var s;
  for (
    let a = e.parent ? t.get(e.parent) : null;
    a;
    a = a.parent ? t.get(a.parent) : null
  )
    if ((s = a.cfg) != null && s.region) return a.cfg.region;
  return "eastus";
};
function Dr({
  e,
  design: t,
  byId: s,
  setEdge: a,
  onDelete: c,
  select: l,
  issues: m,
  onFix: v,
}) {
  const x = s.get(e.from),
    A = s.get(e.to),
    k = ne[e.kind],
    u = j.useMemo(() => {
      const d = Pn(
        x,
        A,
        t.edges.filter((w) => w.id !== e.id),
      );
      return d.kinds && d.from.id === x.id ? d.kinds : [e.kind];
    }, [x, A, t.edges, e.id, e.kind]);
  if (!x || !A) return null;
  const i = Sn(A.type);
  return n.jsxs("div", {
    className: "pg-insp",
    children: [
      n.jsxs("div", {
        className: "pg-insp__head pg-insp__head--edge",
        style: { "--c": k.color },
        children: [
          n.jsx("span", {
            className: "pg-edgeicon",
            style: { "--ec": k.color },
          }),
          n.jsxs("div", {
            children: [
              n.jsx("small", { children: "Connection" }),
              n.jsx("b", { children: k.name }),
            ],
          }),
        ],
      }),
      n.jsxs("div", {
        className: "pg-ends",
        children: [
          n.jsxs("button", {
            onClick: () => l({ kind: "node", id: x.id }),
            children: [
              n.jsx(W, { type: x.type, size: 26 }),
              n.jsx("span", { children: x.name }),
            ],
          }),
          n.jsx("span", {
            className: "pg-ends__arrow",
            style: { color: k.color },
            children: e.kind === "peering" ? "⟷" : "⟶",
          }),
          n.jsxs("button", {
            onClick: () => l({ kind: "node", id: A.id }),
            children: [
              n.jsx(W, { type: A.type, size: 26 }),
              n.jsx("span", { children: A.name }),
            ],
          }),
        ],
      }),
      n.jsx("p", { className: "pg-insp__desc", children: k.desc }),
      n.jsxs("div", {
        className: "pg-sec",
        children: [
          u.length > 1 &&
            n.jsxs("label", {
              className: "pg-f",
              children: [
                n.jsx("span", { children: "Type of connection" }),
                n.jsx("select", {
                  value: e.kind,
                  onChange: (d) => {
                    const w = d.target.value,
                      o = Ce(x, A, w);
                    a(e.id, { kind: w, role: o.role, label: o.label });
                  },
                  children: u.map((d) =>
                    n.jsx("option", { value: d, children: ne[d].name }, d),
                  ),
                }),
              ],
            }),
          e.kind === "rbac" &&
            n.jsxs(n.Fragment, {
              children: [
                n.jsxs("label", {
                  className: "pg-f",
                  children: [
                    n.jsx("span", { children: "Role" }),
                    n.jsxs("select", {
                      value: e.role || "",
                      onChange: (d) => a(e.id, { role: d.target.value }),
                      children: [
                        !i.includes(e.role) &&
                          e.role &&
                          n.jsx("option", { value: e.role, children: e.role }),
                        i.map((d) =>
                          n.jsx("option", { value: d, children: d }, d),
                        ),
                      ],
                    }),
                    n.jsxs("small", {
                      children: [
                        "Scope: ",
                        A.name,
                        ". The role applies to ",
                        A.name,
                        " and everything inside it. Pick the least powerful role that does the job.",
                      ],
                    }),
                  ],
                }),
                n.jsxs("p", {
                  className: "pg-small pg-muted",
                  children: [
                    "In the portal: ",
                    A.name,
                    " → Access control (IAM) → + Add role assignment → ",
                    e.role,
                    ".",
                  ],
                }),
              ],
            }),
          e.kind === "traffic" &&
            n.jsxs("label", {
              className: "pg-f",
              children: [
                n.jsx("span", {
                  children: "Label (protocol / port / purpose)",
                }),
                n.jsx("input", {
                  value: e.label || "",
                  onChange: (d) =>
                    a(e.id, { label: d.target.value }, "elabel:" + e.id),
                  placeholder: "HTTPS 443",
                  spellCheck: !1,
                }),
              ],
            }),
        ],
      }),
      n.jsx(Vn, { issues: m, onFix: v }),
      n.jsx("div", {
        className: "pg-insp__actions",
        children: n.jsxs("button", {
          className: "pg-btn pg-btn--danger",
          onClick: c,
          children: [n.jsx(B, { d: R.trash }), " Delete connection"],
        }),
      }),
    ],
  });
}
function Pr({ design: e, counts: t, openStart: s }) {
  return n.jsxs("div", {
    className: "pg-welcome",
    children: [
      n.jsx("h3", { children: "How it works" }),
      n.jsxs("ol", {
        className: "pg-steps",
        children: [
          n.jsxs("li", {
            children: [
              n.jsx(W, { type: "tenant", size: 26 }),
              n.jsxs("span", {
                children: [
                  n.jsx("b", { children: "Tenant" }),
                  " on the board: your organisation in Microsoft Entra ID. Users, groups and app identities go here.",
                ],
              }),
            ],
          }),
          n.jsxs("li", {
            children: [
              n.jsx(W, { type: "subscription", size: 26 }),
              n.jsxs("span", {
                children: [
                  n.jsx("b", { children: "Subscription" }),
                  " inside the tenant: where you are billed. Add as many as you need (prod, dev…).",
                ],
              }),
            ],
          }),
          n.jsxs("li", {
            children: [
              n.jsx(W, { type: "resourceGroup", size: 26 }),
              n.jsxs("span", {
                children: [
                  n.jsx("b", { children: "Resource group" }),
                  " inside a subscription: a folder for resources that belong together.",
                ],
              }),
            ],
          }),
          n.jsxs("li", {
            children: [
              n.jsx(W, { type: "vnet", size: 26 }),
              n.jsxs("span", {
                children: [
                  n.jsx("b", { children: "Resources" }),
                  " inside the resource group. Networks hold subnets, subnets hold VMs and private endpoints, plans hold web apps.",
                ],
              }),
            ],
          }),
          n.jsxs("li", {
            children: [
              n.jsx(W, { type: "managedIdentity", size: 26 }),
              n.jsxs("span", {
                children: [
                  n.jsx("b", { children: "Connect" }),
                  " boxes by dragging the round handle: traffic, role assignments, private endpoints, peering, diagnostics.",
                ],
              }),
            ],
          }),
        ],
      }),
      n.jsx("p", {
        className: "pg-muted pg-small",
        children:
          "Boxes grow as you add things. If something can't go where you drop it, the box turns red and you'll hear why.",
      }),
      e.nodes.length > 0 &&
        n.jsxs("p", {
          className: "pg-small",
          children: [
            "Select any box to see and change its settings. Your design has ",
            t.error,
            " error",
            t.error === 1 ? "" : "s",
            " and ",
            t.warn,
            " warning",
            t.warn === 1 ? "" : "s",
            ".",
          ],
        }),
      n.jsxs("button", {
        className: "pg-btn",
        onClick: s,
        children: [n.jsx(B, { d: R.template }), " Browse templates"],
      }),
    ],
  });
}
function Ir({ design: e, sel: t, onPick: s }) {
  const { kids: a } = se(e.nodes),
    c = (l, m) =>
      n.jsxs(
        "li",
        {
          children: [
            n.jsxs("button", {
              className: `pg-out ${(t == null ? void 0 : t.id) === l.id ? "is-on" : ""}`,
              style: { paddingLeft: 8 + m * 14 },
              onClick: () => s(l.id),
              children: [
                n.jsx(W, { type: l.type, size: 18 }),
                n.jsx("span", { children: l.name }),
                n.jsx("small", { children: D(l.type).name }),
              ],
            }),
            (a.get(l.id) || []).length > 0 &&
              n.jsx("ul", { children: a.get(l.id).map((v) => c(v, m + 1)) }),
          ],
        },
        l.id,
      );
  return e.nodes.length
    ? n.jsx("ul", {
        className: "pg-outline",
        children: (a.get(null) || []).map((l) => c(l, 0)),
      })
    : n.jsx("p", {
        className: "pg-muted pg-pad",
        children: "Nothing on the board yet.",
      });
}
function Gr({ issues: e, onPick: t, onFix: s, onFixAll: a }) {
  const c = e.filter((m) => m.fix && m.sev !== "tip").length;
  if (!e.length)
    return n.jsxs("div", {
      className: "pg-allgood",
      children: [
        n.jsx(W, { type: "defender", size: 40 }),
        n.jsx("b", { children: "No problems found" }),
        n.jsx("p", {
          className: "pg-muted pg-small",
          children:
            "The checks cover naming rules, IP ranges, network security, private access, identities and roles, monitoring and cost.",
        }),
      ],
    });
  const l = [
    ["error", "Errors", "Azure would reject these or they will not work."],
    ["warn", "Warnings", "Works, but risky or not best practice."],
    ["tip", "Suggestions", "Good next steps."],
  ];
  return n.jsxs("div", {
    className: "pg-checks",
    children: [
      c > 1 &&
        n.jsxs("button", {
          className: "pg-btn pg-btn--primary pg-btn--block",
          onClick: a,
          children: ["Fix ", c, " errors & warnings automatically"],
        }),
      l.map(([m, v, x]) => {
        const A = e.filter((k) => k.sev === m);
        return A.length
          ? n.jsxs(
              "section",
              {
                children: [
                  n.jsxs("div", {
                    className: `pg-checks__head pg-checks__head--${m}`,
                    children: [v, " ", n.jsx("small", { children: A.length })],
                  }),
                  n.jsx("p", { className: "pg-muted pg-small", children: x }),
                  A.map((k) =>
                    n.jsxs(
                      "div",
                      {
                        className: `pg-issue pg-issue--${m} is-click`,
                        onClick: () => t(k),
                        children: [
                          n.jsx("b", { children: k.title }),
                          n.jsx("span", { children: k.msg }),
                          k.fix &&
                            n.jsx("button", {
                              className: "pg-link",
                              onClick: (u) => {
                                (u.stopPropagation(), s(k));
                              },
                              children: "Fix it",
                            }),
                        ],
                      },
                      k.id,
                    ),
                  ),
                ],
              },
              m,
            )
          : null;
      }),
    ],
  });
}
function Bn({ title: e, sub: t, onClose: s, children: a, wide: c }) {
  return (
    j.useEffect(() => {
      const l = (m) => m.key === "Escape" && s();
      return (
        document.addEventListener("keydown", l),
        () => document.removeEventListener("keydown", l)
      );
    }, [s]),
    n.jsx("div", {
      className: "pg-modal",
      onPointerDown: (l) => l.target === l.currentTarget && s(),
      children: n.jsxs("div", {
        className: `pg-modal__card ${c ? "is-wide" : ""}`,
        role: "dialog",
        "aria-modal": "true",
        "aria-label": e,
        children: [
          n.jsxs("header", {
            children: [
              n.jsxs("div", {
                children: [
                  n.jsx("h2", { children: e }),
                  t && n.jsx("p", { children: t }),
                ],
              }),
              n.jsx("button", {
                className: "pg-tb",
                onClick: s,
                "aria-label": "Close",
                children: n.jsx(B, { d: R.x }),
              }),
            ],
          }),
          n.jsx("div", { className: "pg-modal__body", children: a }),
        ],
      }),
    })
  );
}
function Lr({ hasDesign: e, onClose: t, onBlank: s, onTemplate: a }) {
  return n.jsxs(Bn, {
    title: "Azure Design Playground",
    sub: "Design an Azure environment visually, check it against best practice, then follow the generated portal steps to build it for real.",
    onClose: t,
    wide: !0,
    children: [
      n.jsxs("div", {
        className: "pg-starts",
        children: [
          n.jsxs("button", {
            className: "pg-start pg-start--blank",
            onClick: s,
            children: [
              n.jsxs("div", {
                className: "pg-start__art",
                children: [
                  n.jsx(W, { type: "tenant", size: 34 }),
                  n.jsx("span", { children: "→" }),
                  n.jsx(W, { type: "subscription", size: 34 }),
                  n.jsx("span", { children: "→" }),
                  n.jsx(W, { type: "resourceGroup", size: 34 }),
                ],
              }),
              n.jsx("b", {
                children: e
                  ? "Start a new blank design"
                  : "Start from scratch (guided)",
              }),
              n.jsx("span", {
                children:
                  "Tips walk you through tenant → subscription → resource group → resources.",
              }),
            ],
          }),
          wr.map((c) => {
            const l = c.make(),
              m = [...new Set(l.nodes.map((v) => v.type))]
                .filter(
                  (v) =>
                    ![
                      "tenant",
                      "subscription",
                      "resourceGroup",
                      "mgmtGroup",
                    ].includes(v),
                )
                .slice(0, 6);
            return n.jsxs(
              "button",
              {
                className: "pg-start",
                onClick: () => a(c),
                children: [
                  n.jsx("div", {
                    className: "pg-start__art",
                    children: m.map((v) => n.jsx(W, { type: v, size: 30 }, v)),
                  }),
                  n.jsxs("b", {
                    children: [
                      c.name,
                      " ",
                      n.jsx("small", { children: c.level }),
                    ],
                  }),
                  n.jsx("span", { children: c.blurb }),
                ],
              },
              c.id,
            );
          }),
        ],
      }),
      e &&
        n.jsx("p", {
          className: "pg-muted pg-small",
          children:
            "Opening a template replaces the board. You can always Undo.",
        }),
    ],
  });
}
function On({ text: e }) {
  const [t, s] = j.useState(!1);
  return n.jsxs("div", {
    className: "pg-code",
    children: [
      n.jsx("pre", { children: n.jsx("code", { children: e }) }),
      n.jsx("button", {
        onClick: () => {
          var a;
          (a = navigator.clipboard) == null ||
            a.writeText(e).then(() => {
              (s(!0), setTimeout(() => s(!1), 1400));
            });
        },
        children: t ? "Copied" : "Copy",
      }),
    ],
  });
}
function Tr({ design: e, onClose: t, onToggle: s, onPick: a, fileName: c }) {
  const l = j.useMemo(() => bt(e), [e]),
    m = l.flatMap((k) => k.steps),
    v = m.filter((k) => {
      var u;
      return (u = e.done) == null ? void 0 : u[k.key];
    }).length,
    [x, A] = j.useState(!0);
  return n.jsxs(Bn, {
    title: "Build guide",
    sub: `${m.length} steps to build “${e.name}” in your Azure subscription, in the right order. Tick them off as you go.`,
    onClose: t,
    wide: !0,
    children: [
      n.jsxs("div", {
        className: "pg-guide__bar",
        children: [
          n.jsx("div", {
            className: "pg-progress",
            "aria-label": `${v} of ${m.length} done`,
            children: n.jsx("i", {
              style: { width: `${m.length ? (v / m.length) * 100 : 0}%` },
            }),
          }),
          n.jsxs("span", {
            className: "pg-small",
            children: [v, "/", m.length, " done"],
          }),
          n.jsxs("label", {
            className: "pg-check",
            children: [
              n.jsx("input", {
                type: "checkbox",
                checked: x,
                onChange: (k) => A(k.target.checked),
              }),
              " Show Azure CLI",
            ],
          }),
          n.jsxs("button", {
            className: "pg-btn",
            onClick: () => {
              var k;
              return (k = navigator.clipboard) == null
                ? void 0
                : k.writeText(Rn(e, l));
            },
            children: [n.jsx(B, { d: R.copy }), " Copy as Markdown"],
          }),
          n.jsxs("button", {
            className: "pg-btn",
            onClick: () =>
              et(new Blob([_n(e, l)], { type: "text/x-sh" }), `${c}.sh`),
            children: [n.jsx(B, { d: R.down }), " CLI script"],
          }),
        ],
      }),
      n.jsxs("p", {
        className: "pg-small pg-muted",
        children: [
          "Commands are starters: replace the <placeholders>, review, and run them in Azure Cloud Shell after ",
          n.jsx("code", { children: "az login" }),
          ". The portal path is given for every step.",
        ],
      }),
      l.map((k, u) =>
        n.jsxs(
          "section",
          {
            className: "pg-phase",
            children: [
              n.jsxs("h3", {
                children: [n.jsx("span", { children: u + 1 }), k.title],
              }),
              k.note &&
                n.jsx("p", {
                  className: "pg-muted pg-small",
                  children: k.note,
                }),
              k.steps.map((i) => {
                var d, w, o;
                return n.jsxs(
                  "article",
                  {
                    className: `pg-step ${(d = e.done) != null && d[i.key] ? "is-done" : ""}`,
                    children: [
                      n.jsx("label", {
                        className: "pg-step__tick",
                        children: n.jsx("input", {
                          type: "checkbox",
                          checked: !!((w = e.done) != null && w[i.key]),
                          onChange: () => s(i.key),
                          "aria-label": `Mark step ${i.n} done`,
                        }),
                      }),
                      n.jsxs("div", {
                        className: "pg-step__body",
                        children: [
                          n.jsxs("div", {
                            className: "pg-step__title",
                            children: [
                              n.jsx("span", {
                                className: "pg-step__n",
                                children: i.n,
                              }),
                              n.jsx("b", { children: i.title }),
                              i.node &&
                                n.jsx("button", {
                                  className: "pg-link",
                                  onClick: () => a(i.node),
                                  children: "Show on board",
                                }),
                            ],
                          }),
                          n.jsxs("p", {
                            className: "pg-step__where",
                            children: [
                              n.jsx("b", { children: "Portal:" }),
                              " ",
                              i.where,
                            ],
                          }),
                          ((o = i.settings) == null ? void 0 : o.length) > 0 &&
                            n.jsx("dl", {
                              className: "pg-settings",
                              children: i.settings.map(([g, h], b) =>
                                n.jsxs(
                                  "div",
                                  {
                                    children: [
                                      n.jsx("dt", { children: g }),
                                      n.jsx("dd", { children: String(h) }),
                                    ],
                                  },
                                  b,
                                ),
                              ),
                            }),
                          i.note &&
                            n.jsx("p", {
                              className: "pg-step__note",
                              children: i.note,
                            }),
                          x && i.cli && n.jsx(On, { text: i.cli }),
                        ],
                      }),
                    ],
                  },
                  i.key,
                );
              }),
            ],
          },
          k.id,
        ),
      ),
    ],
  });
}
export { Rr as default };
