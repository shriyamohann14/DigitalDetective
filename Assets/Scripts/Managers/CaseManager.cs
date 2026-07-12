using System.Collections.Generic;
using UnityEngine;

public class CaseManager : MonoBehaviour
{
    public static CaseManager Instance;

    [SerializeField]
    private List<DetectiveCase> cases = new List<DetectiveCase>();

    private void Awake()
    {
        if (Instance == null)
        {
            Instance = this;
            DontDestroyOnLoad(gameObject);
        }
        else
        {
            Destroy(gameObject);
        }
    }

    public void AddCase(DetectiveCase detectiveCase)
    {
        cases.Add(detectiveCase);
    }

    public DetectiveCase GetCase(int id)
    {
        return cases.Find(c => c.id == id);
    }

    public List<DetectiveCase> GetAllCases()
    {
        return cases;
    }
}